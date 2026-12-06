import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { GoogleGenerativeAI } from '@google/generative-ai';

dotenv.config();

const app = express();
const port = process.env.PORT || process.env.BACKEND_PORT || 5001;

app.use(cors());
app.use(express.json());

const genAI = new GoogleGenerativeAI(process.env.VITE_GEMINI_API_KEY);

let vectorDatabase = [];

const calculateCosineSimilarity = (vecA, vecB) => {
  const dotProduct = vecA.reduce((sum, a, i) => sum + a * vecB[i], 0);
  const magnitudeA = Math.sqrt(vecA.reduce((sum, a) => sum + a * a, 0));
  const magnitudeB = Math.sqrt(vecB.reduce((sum, b) => sum + b * b, 0));

  if (magnitudeA === 0 || magnitudeB === 0) return 0;
  return dotProduct / (magnitudeA * magnitudeB);
};

const generateSimpleEmbedding = (text) => {
  const dim = 384;
  const embedding = new Array(dim).fill(0);

  for (let i = 0; i < text.length; i++) {
    const charCode = text.charCodeAt(i);
    embedding[i % dim] += Math.sin(charCode / 100) * 0.5;
    embedding[(i + 1) % dim] += Math.cos(charCode / 100) * 0.5;
  }

  const magnitude = Math.sqrt(embedding.reduce((sum, val) => sum + val * val, 0));
  return embedding.map(val => magnitude > 0 ? val / magnitude : val);
};

app.post('/api/add-text', async (req, res) => {
  try {
    const { texts } = req.body;

    if (!Array.isArray(texts) || texts.length === 0) {
      return res.status(400).json({ error: 'Invalid texts array' });
    }

    const results = [];

    for (const text of texts) {
      const embedding = generateSimpleEmbedding(text);

      vectorDatabase.push({
        id: `${Date.now()}-${Math.random()}`,
        text,
        embedding,
        createdAt: new Date().toISOString()
      });

      results.push({
        text,
        embeddingSize: embedding.length,
        success: true
      });
    }

    res.json({
      message: 'Texts added successfully',
      count: results.length,
      results,
      totalInDatabase: vectorDatabase.length
    });
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/database', (req, res) => {
  try {
    const response = vectorDatabase.map(item => ({
      id: item.id,
      text: item.text,
      createdAt: item.createdAt
    }));
    res.json({
      count: vectorDatabase.length,
      items: response
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/similarity', (req, res) => {
  try {
    const { textId1, textId2 } = req.body;

    if (!textId1 || !textId2) {
      return res.status(400).json({ error: 'Both textId1 and textId2 are required' });
    }

    const item1 = vectorDatabase.find(item => item.id === textId1);
    const item2 = vectorDatabase.find(item => item.id === textId2);

    if (!item1 || !item2) {
      return res.status(404).json({ error: 'One or both texts not found' });
    }

    const similarity = calculateCosineSimilarity(item1.embedding, item2.embedding);

    res.json({
      text1: item1.text,
      text2: item2.text,
      similarity: parseFloat(similarity.toFixed(6))
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/all-similarities', (req, res) => {
  try {
    if (vectorDatabase.length < 2) {
      return res.status(400).json({ error: 'Need at least 2 texts to calculate similarities' });
    }

    const similarities = [];

    for (let i = 0; i < vectorDatabase.length; i++) {
      for (let j = i + 1; j < vectorDatabase.length; j++) {
        const similarity = calculateCosineSimilarity(
          vectorDatabase[i].embedding,
          vectorDatabase[j].embedding
        );

        similarities.push({
          text1: vectorDatabase[i].text,
          text2: vectorDatabase[j].text,
          similarity: parseFloat(similarity.toFixed(6)),
          id1: vectorDatabase[i].id,
          id2: vectorDatabase[j].id
        });
      }
    }

    similarities.sort((a, b) => b.similarity - a.similarity);

    res.json({
      totalPairs: similarities.length,
      similarities
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.delete('/api/clear-database', (req, res) => {
  try {
    vectorDatabase = [];
    res.json({ message: 'Database cleared successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.delete('/api/delete/:id', (req, res) => {
  try {
    const { id } = req.params;
    const index = vectorDatabase.findIndex(item => item.id === id);

    if (index === -1) {
      return res.status(404).json({ error: 'Text not found' });
    }

    const deletedItem = vectorDatabase.splice(index, 1)[0];
    res.json({
      message: 'Text deleted successfully',
      deleted: deletedItem.text
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(port, () => {
  console.log(`Backend server running at http://localhost:${port}`);
});
