require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const fetch = require('node-fetch');
const fs = require('fs');
const path = require('path');

const app = express();
app.use(cors());
app.use(bodyParser.json());

const PORT = process.env.PORT || 4000;

// Simple save endpoint (saves JSON to disk for demo)
app.post('/api/saveResume', (req, res) => {
  const data = req.body;
  const id = Date.now();
  const outPath = path.join(__dirname, `resume_${id}.json`);
  fs.writeFileSync(outPath, JSON.stringify(data, null, 2));
  res.json({ status: 'ok', id });
});

// AI suggestion endpoint (placeholder using OpenAI API - replace with real key)
app.post('/api/suggest', async (req, res) => {
  const resume = req.body;
  // Replace with your OpenAI API key in .env: OPENAI_API_KEY=sk-...
  const OPENAI_KEY = process.env.OPENAI_API_KEY || '';
  if (!OPENAI_KEY) {
    return res.status(400).json({ error: 'Missing OPENAI_API_KEY in environment' });
  }

  const prompt = `You are an expert resume writer. Suggest concise, actionable improvements for the following resume JSON. Reply with bullet points.
Resume JSON:
${JSON.stringify(resume, null, 2)}`;

  try {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${OPENAI_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: 'gpt-3.5-turbo',
        messages: [{ role: 'user', content: prompt }],
        max_tokens: 400
      })
    });
    const data = await response.json();
    const suggestion = data.choices?.[0]?.message?.content || '';
    res.json({ suggestion });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'AI request failed', details: String(err) });
  }
});

// Simple PDF export example route (returns a small PDF)
app.get('/api/samplePdf', (req, res) => {
  const filePath = path.join(__dirname, 'sample_resume.pdf');
  if (fs.existsSync(filePath)) {
    res.sendFile(filePath);
  } else {
    res.status(404).send('Sample PDF not found on server.');
  }
});

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});