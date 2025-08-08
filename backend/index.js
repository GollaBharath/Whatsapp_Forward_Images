require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const axios = require('axios');

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect(process.env.MONGO_URI);

const db = mongoose.connection;
db.on('error', console.error.bind(console, 'MongoDB connection error:'));
db.once('open', () => {
  console.log('Connected to MongoDB');
});

// Image Schema
const imageSchema = new mongoose.Schema({
  prompt: String,
  url: String,
  createdAt: { type: Date, default: Date.now },
});
const Image = mongoose.model('Image', imageSchema);

// API routes
app.get('/api/images', async (req, res) => {
  const images = await Image.find().sort({ createdAt: -1 });
  res.json(images);
});

app.post('/api/images', async (req, res) => {
  const { prompt } = req.body;
  if (!prompt) return res.status(400).json({ error: 'Prompt is required' });

  try {
    // Call Google Gemini API for image generation
    // Use a supported Gemini model for image generation
    const geminiRes = await axios.post(
      'https://generativelanguage.googleapis.com/v1/models/gemini-1.5-pro:generateContent',
      {
        contents: [{ parts: [{ text: prompt }] }],
      },
      {
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': process.env.GEMINI_API_KEY,
        },
      }
    );

    // Extract image URL or base64 from Gemini response
    // This is a placeholder; adjust based on actual Gemini response format
    const imageUrl = geminiRes.data.candidates?.[0]?.content?.parts?.[0]?.imageUrl || '';
    if (!imageUrl) return res.status(500).json({ error: 'Image generation failed' });

    // Save to MongoDB
    const image = new Image({ prompt, url: imageUrl });
    await image.save();
    res.status(201).json(image);
  } catch (err) {
    console.error('Gemini API error:', err.response?.data || err.message);
    res.status(500).json({ error: 'Image generation failed' });
  }
});

app.listen(5000, () => {
  console.log('Server running on port 5000');
});
