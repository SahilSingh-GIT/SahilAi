import express from 'express';
import { generateStreamingResponse } from '../services/ai.service.js';
import { getVectorStore } from '../rag/store.js';

const router = express.Router();

router.get('/health', async (req, res) => {
  const store = await getVectorStore();
  res.json({
    status: 'ok',
    indexReady: !!store
  });
});

router.post('/chat', async (req, res) => {
  const { question, history = [] } = req.body;
  if (!question || typeof question !== 'string' || question.length > 500) {
    return res.status(400).json({ error: 'Invalid question. Maximum length is 500 characters.' });
  }

  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');
  
  await generateStreamingResponse(question, history, res);
});

export default router;
