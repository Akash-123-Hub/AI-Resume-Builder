import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { analyzeResume } from './routes/analyze.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json({ limit: '2mb' }));

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', aiConfigured: Boolean(process.env.OPENAI_API_KEY) });
});

app.post('/api/analyze', analyzeResume);

const server = app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

server.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.error(`\nPort ${PORT} is already in use.`);
    console.error('Another backend is already running — you only need ONE terminal.');
    console.error('Fix: close other backend terminals, or run:');
    console.error(`  netstat -ano | findstr :${PORT}`);
    console.error('  taskkill /PID <pid> /F\n');
    process.exit(1);
  }
  throw err;
});
