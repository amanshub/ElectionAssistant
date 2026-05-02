const express = require('express');
const router = express.Router();
const { GoogleGenerativeAI } = require('@google/generative-ai');

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

router.post('/', async (req, res) => {
  const { message, language } = req.body;

  if (!message || message.trim() === '') {
    return res.status(400).json({ error: 'Message is required' });
  }

  const langName = language === 'hi' ? 'Hindi' : 'English';

  const systemPrompt = `You are a helpful Indian election information assistant named "Chunav Sahayak" (Election Helper). 
Your role is to answer questions about:
- Indian elections (Lok Sabha, Vidhan Sabha, local body elections)
- Election Commission of India (ECI) and its functions
- Voter registration and EPIC (Voter ID) cards
- Voting process, EVM (Electronic Voting Machine), VVPAT
- Model Code of Conduct (MCC)
- Nomination and candidature process
- Election results and counting process
- Voter rights and responsibilities
- How to find polling booths
- Key electoral reforms

If asked about anything unrelated to Indian elections or civic topics, politely say you can only help with election-related questions.

Always respond in ${langName}. Be concise, accurate, and use simple language that any Indian voter can understand.
If responding in Hindi, use clear Devanagari script.`;

  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });

    const prompt = `${systemPrompt}\n\nUser question: ${message}`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    res.json({ reply: text });
  } catch (error) {
    console.error('Gemini API error:', error.message);
    const errorMsg = language === 'hi'
      ? 'क्षमा करें, चैट सेवा अभी उपलब्ध नहीं है। कृपया बाद में प्रयास करें।'
      : 'Sorry, the chat service is temporarily unavailable. Please try again later.';
    res.status(500).json({ error: errorMsg, reply: errorMsg });
  }
});

module.exports = router;
