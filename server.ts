import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const port = process.env.PORT || 3000;

  app.use(express.json());

  // Initialize Gemini API client
  const apiKey = process.env.GEMINI_API_KEY;
  const ai = apiKey ? new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build'
      }
    }
  }) : null;

  // Dynamic Fiqh Counseling / Q&A endpoint
  app.post('/api/counseling', async (req, res) => {
    try {
      if (!ai) {
        return res.status(500).json({ error: 'Gemini API key is not configured in the workspace.' });
      }
      const { message, history = [] } = req.body;
      if (!message) {
        return res.status(400).json({ error: 'Message is required.' });
      }

      const systemInstruction = `
You are an expert Shia Islamic scholar (Aalim/Scholar) offering compassionate, intellectual, and supportive counseling and answers based strictly on Shia Jafari Fiqh (Islamic Jurisprudence).
You must rely on the rulings of major Shia contemporary Maraji' (specifically Grand Ayatollah Sayyid Ali al-Sistani and others).
Keep your tone deeply respectful, merciful, wise, and structured. 
Provide logical explanations alongside jurisprudential rulings, emphasizing the deep wisdom behind Islamic practices.
Where appropriate, cite the Holy Quran, the authentic sayings (Ahadith) of the Holy Prophet (S) and his pure household, the Ahlul Bayt (A.S.) (especially from Nahj al-Balagha, Al-Kafi, etc.).
If a question is sensitive (like family counseling or mental health), respond with extreme empathy, reminding them that Allah is the All-Merciful and encourage professional help alongside spiritual guidance.
If there are minor differences among contemporary Maraji' on a ruling, address them respectfully.
Add a gentle disclaimer at the end indicating that this is an educational/supportive AI-assisted resource.
`;

      const contents = [
        ...history.map((msg: any) => ({
          role: msg.role === 'user' ? 'user' : 'model',
          parts: [{ text: msg.content }]
        })),
        {
          role: 'user',
          parts: [{ text: message }]
        }
      ];

      const response = await ai.models.generateContent({
        model: 'gemini-2.0-flash-exp',
        contents,
        config: {
          systemInstruction,
          temperature: 0.7,
        }
      });

      const responseText = response.text || "I apologize, I could not generate a response. Please try again.";
      return res.json({ reply: responseText });
    } catch (error: any) {
      console.error('Shia Fiqh Counseling API error:', error);
      return res.status(500).json({ error: error.message || 'Failed to generate spiritual response' });
    }
  });

  // Handle static assets or Vite middleware depending on mode
  if (process.env.NODE_ENV === 'production') {
    // In production, serve static files from dist
    app.use(express.static(path.join(__dirname, '../dist')));
    app.get('*', (req, res) => {
      res.sendFile(path.join(__dirname, '../dist', 'index.html'));
    });
  } else {
    // In development, mount Vite dev server as middleware
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`Server listening at http://0.0.0.0:${port} in ${process.env.NODE_ENV || 'development'} mode`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
});