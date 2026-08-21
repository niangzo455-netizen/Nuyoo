import express from 'express';
import path from 'path';
import fs from 'fs';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';

// Initialize Gemini SDK with telemetry header
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

// Storage folder & file for persistent card storage
const DATA_DIR = path.join(process.cwd(), 'data');
const CARDS_FILE = path.join(DATA_DIR, 'cards.json');

if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

// In-memory cache synced with disk
let cardsDb: Record<string, any> = {};

if (fs.existsSync(CARDS_FILE)) {
  try {
    const raw = fs.readFileSync(CARDS_FILE, 'utf-8');
    cardsDb = JSON.parse(raw);
  } catch (err) {
    console.error('Error reading cards file, initializing empty db', err);
    cardsDb = {};
  }
}

function saveDb() {
  try {
    fs.writeFileSync(CARDS_FILE, JSON.stringify(cardsDb, null, 2), 'utf-8');
  } catch (err) {
    console.error('Error saving cards db:', err);
  }
}

function generateCardId(): string {
  const chars = 'abcdefghjkmnpqrstuvwxyz23456789';
  let id = '';
  for (let i = 0; i < 6; i++) {
    id += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  // Check if exists
  if (cardsDb[id]) {
    return generateCardId();
  }
  return id;
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  // JSON Body parser with reasonable limit for compressed base64 images
  app.use(express.json({ limit: '15mb' }));

  // Health check
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', time: new Date().toISOString() });
  });

  // Gemini AI endpoint: Improve / rewrite / adapt greeting message
  app.post('/api/gemini/improve-message', async (req, res) => {
    try {
      const {
        message,
        occasion,
        language,
        tone,
        recipientName,
        senderName,
        modifier,
      } = req.body;

      if (!message || typeof message !== 'string') {
        return res.status(400).json({ error: 'Message is required' });
      }

      const prompt = `
Tu es le rédacteur expert de Nuyoo, une application de cartes de vœux numériques interactives et chaleureuses.
L'utilisateur veut envoyer une carte numérique.

Détails de la demande :
- Occasion : ${occasion || 'Célébration'}
- Destinataire : ${recipientName || 'Un être cher'}
- Expéditeur : ${senderName || 'Quelqu\'un de proche'}
- Langue souhaitée : ${language || 'fr'} (fr = Français soigné, fr_wo = Français teinté d'expressions wolof naturelles et chaleureuses, wo = Wolof authentique, en = Anglais)
- Ton souhaité : ${tone || 'émouvant'}
- Message original de l'utilisateur : """${message}"""
${modifier ? `- Demande de modification spécifique : ${modifier}` : ''}

Règles impératives :
1. Préserve absolument le sens, la sincérité et l'intention de l'utilisateur. Ne rajoute pas de faux faits ni d'événements imaginés.
2. Si la langue est 'fr_wo', incorpore naturellement et avec goût des expressions wolof authentiques de bénédiction et d'affection (ex: "Yàlla na nga fi yàgg lool", "Jàmm ak xéewal", "Sama xarit", "Sama xol rekk", "Ndéwénël", "Barké", etc.) sans alourdir le texte.
3. Produis un message élégant, percutant et vibrant d'émotion.
4. Remplis les différentes variantes demandées dans le schéma JSON.
`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.7-flash',
        contents: prompt,
        config: {
          systemInstruction: 'Tu es un maître des vœux chaleureux, poétiques et modernes, expert en français et en culture sénégalaise/africaine et universelle. Tu réponds exclusivement en format JSON structuré.',
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              improvedMessage: {
                type: Type.STRING,
                description: 'Le message principal amélioré respectant le ton, l\'occasion et la langue.',
              },
              shortVersion: {
                type: Type.STRING,
                description: 'Une version courte, percutante et directe pour mobile.',
              },
              emotionalVersion: {
                type: Type.STRING,
                description: 'Une version profondément touchante et pleine de tendresse.',
              },
              funnyVersion: {
                type: Type.STRING,
                description: 'Une version drôle, joyeuse et pleine de bonne humeur.',
              },
              wolofTouch: {
                type: Type.STRING,
                description: 'Une version magnifiquement enrichie d\'expressions wolof et de prières bienveillantes.',
              },
            },
            required: ['improvedMessage', 'shortVersion', 'emotionalVersion', 'funnyVersion'],
          },
        },
      });

      const responseText = response.text;
      if (!responseText) {
        throw new Error('Empty AI response');
      }

      const result = JSON.parse(responseText);
      res.json(result);
    } catch (err: any) {
      console.error('Gemini error:', err);
      res.status(500).json({
        error: 'Erreur lors de l\'amélioration du message',
        details: err?.message,
      });
    }
  });

  // Create and save card
  app.post('/api/cards', (req, res) => {
    try {
      const cardData = req.body;
      if (!cardData || !cardData.message) {
        return res.status(400).json({ error: 'Données de carte incomplètes' });
      }

      const cardId = cardData.id || generateCardId();
      const newCard = {
        ...cardData,
        id: cardId,
        createdAt: cardData.createdAt || Date.now(),
        views: 0,
        reactions: { heart: 0, applause: 0, happy: 0, sparkle: 0 },
      };

      cardsDb[cardId] = newCard;
      saveDb();

      res.status(201).json({
        success: true,
        cardId,
        card: newCard,
      });
    } catch (err: any) {
      console.error('Error saving card:', err);
      res.status(500).json({ error: 'Erreur lors de l\'enregistrement' });
    }
  });

  // Get card by ID (Recipient view)
  app.get('/api/cards/:id', (req, res) => {
    const cardId = req.params.id;
    const card = cardsDb[cardId];

    if (!card) {
      return res.status(404).json({ error: 'Carte introuvable ou expirée' });
    }

    // Increment views and track openedAt
    card.views = (card.views || 0) + 1;
    if (!card.openedAt) {
      card.openedAt = Date.now();
    }
    saveDb();

    res.json(card);
  });

  // Add reaction to a card
  app.post('/api/cards/:id/react', (req, res) => {
    const cardId = req.params.id;
    const { reactionType } = req.body;
    const card = cardsDb[cardId];

    if (!card) {
      return res.status(404).json({ error: 'Carte introuvable' });
    }

    if (!card.reactions) {
      card.reactions = { heart: 0, applause: 0, happy: 0, sparkle: 0 };
    }

    const key = reactionType || 'heart';
    card.reactions[key] = (card.reactions[key] || 0) + 1;
    saveDb();

    res.json({ success: true, reactions: card.reactions });
  });

  // Global platform statistics
  app.get('/api/stats', (req, res) => {
    const allCards = Object.values(cardsDb);
    const totalCards = allCards.length;
    const totalViews = allCards.reduce((acc: number, c: any) => acc + (c.views || 0), 0);
    res.json({
      totalCards,
      totalViews,
      recentCardsCount: allCards.filter((c: any) => Date.now() - c.createdAt < 86400000).length,
    });
  });

  // Vite middleware setup
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`✨ Nuyoo server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
