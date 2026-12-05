const express = require('express');
const { SONGS, readDb, writeDb } = require('../storage/store');

const router = express.Router();

router.get('/health', (_req, res) => {
  res.json({
    ok: true,
    storage: 'express-json-store',
    couple: {
      boyfriend: 'Soyel',
      girlfriend: 'Tamima',
      birthday: '2006-08-31',
      anniversary: '2024-10-20',
      firstMeet: '2024-11-14',
    },
    timestamp: new Date().toISOString(),
  });
});

router.get('/songs', (_req, res) => {
  res.json(SONGS);
});

router.get('/memories', (_req, res) => {
  const db = readDb();
  res.json(db.memories || []);
});

router.post('/memories/:id/heart', (req, res) => {
  const { id } = req.params;
  const db = readDb();
  const target = db.memories.find((m) => m._id === id || m.slug === id);
  if (!target) {
    return res.status(404).json({ error: 'Memory not found' });
  }
  target.hearts = (target.hearts || 0) + 1;
  writeDb(db);
  return res.json(target);
});

router.get('/notes', (_req, res) => {
  const db = readDb();
  const notes = [...(db.notes || [])].sort(
    (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
  );
  res.json(notes);
});

router.post('/notes', (req, res) => {
  const { author, mood, songQuote, message } = req.body || {};
  if (!message || !String(message).trim()) {
    return res.status(400).json({ error: 'Please write a sweet note first.' });
  }

  const db = readDb();
  const newNote = {
    _id: `note-${Date.now()}`,
    author: author === 'Soyel' ? 'Soyel' : 'Tamima',
    mood: String(mood || 'Be Intehaan Mood').slice(0, 60),
    songQuote: String(
      songQuote || 'Be intehaan, be intehaan... Yun pyaar kar, be intehaan.'
    ).slice(0, 200),
    message: String(message).trim().slice(0, 600),
    createdAt: new Date().toISOString(),
  };

  db.notes.unshift(newNote);
  writeDb(db);
  return res.status(201).json(newNote);
});

router.delete('/notes/:id', (req, res) => {
  const { id } = req.params;
  const db = readDb();
  const before = db.notes.length;
  db.notes = db.notes.filter((n) => n._id !== id);
  if (db.notes.length === before) {
    return res.status(404).json({ error: 'Note not found' });
  }
  writeDb(db);
  return res.json({ deleted: true, id });
});

router.get('/progress', (_req, res) => {
  const db = readDb();
  res.json(db.progress);
});

router.post('/progress/quiz', (req, res) => {
  const score = Number(req.body?.score || 0);
  const completed = Boolean(req.body?.completed);

  const db = readDb();
  db.progress.quizScore = Math.max(db.progress.quizScore || 0, score);
  db.progress.quizCompleted = db.progress.quizCompleted || completed;
  if (completed && !db.progress.unlockedSecrets.includes('quiz-letter')) {
    db.progress.unlockedSecrets.push('quiz-letter');
  }
  db.progress.updatedAt = new Date().toISOString();
  writeDb(db);
  res.json(db.progress);
});

router.post('/progress/puzzle', (req, res) => {
  const puzzleId = String(req.body?.puzzleId || '').trim();
  if (!puzzleId) {
    return res.status(400).json({ error: 'puzzleId is required' });
  }

  const db = readDb();
  if (!db.progress.solvedPuzzles.includes(puzzleId)) {
    db.progress.solvedPuzzles.push(puzzleId);
  }
  if (!db.progress.unlockedSecrets.includes(puzzleId)) {
    db.progress.unlockedSecrets.push(puzzleId);
  }
  db.progress.updatedAt = new Date().toISOString();
  writeDb(db);
  return res.json(db.progress);
});

module.exports = router;
