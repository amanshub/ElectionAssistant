const express = require('express');
const router = express.Router();
const axios = require('axios');
const mockNews = require('../data/mock-news.json');

router.get('/', async (req, res) => {
  const lang = req.query.lang === 'hi' ? 'hi' : 'en';

  try {
    const response = await axios.get('https://gnews.io/api/v4/search', {
      params: {
        q: 'India election',
        lang: lang,
        country: 'in',
        max: 9,
        token: process.env.GNEWS_API_KEY,
      },
      timeout: 8000,
    });

    if (response.data.articles && response.data.articles.length > 0) {
      return res.json({ articles: response.data.articles, source: 'live' });
    }

    // GNews returned empty — use mock
    return res.json({ articles: mockNews[lang] || mockNews.en, source: 'mock' });

  } catch (error) {
    console.error('GNews API error:', error.message);
    // Fallback to mock news
    return res.json({ articles: mockNews[lang] || mockNews.en, source: 'mock' });
  }
});

module.exports = router;
