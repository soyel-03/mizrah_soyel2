import { ENHANCED_MEMORIES } from '../data/content';

const API_BASE = (import.meta.env.VITE_API_URL || '').replace(/\/+$/, '');
const apiUrl = (path) => `${API_BASE}${path}`;

const STORAGE_KEYS = {
  memories: 'soyel_tamima_memories_v1',
  notes: 'soyel_tamima_notes_v1',
  progress: 'soyel_tamima_progress_v1',
};

const DEFAULT_NOTES = [
  {
    _id: 'local-note-1',
    author: 'Soyel',
    mood: 'Be Intehaan Mood',
    songQuote: 'Be intehaan, be intehaan... Yun pyaar kar, be intehaan.',
    message:
      'Dear Tamima, I made every corner of this site to remind you that whether we are eating momos at Noodle Time or laughing over a toy bike, my heart always picks you.',
    createdAt: '2026-11-27T18:00:00.000Z',
  },
];

async function safeFetch(url, options = {}) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 1800);
  try {
    const res = await fetch(url, { ...options, signal: controller.signal });
    clearTimeout(timeout);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } catch (err) {
    clearTimeout(timeout);
    throw err;
  }
}

export async function fetchHealth() {
  try {
    return await safeFetch(apiUrl('/api/health'));
  } catch {
    return { ok: true, storage: 'browser-local' };
  }
}

export async function fetchMemories() {
  try {
    return await safeFetch(apiUrl('/api/memories'));
  } catch {
    const cached = localStorage.getItem(STORAGE_KEYS.memories);
    if (cached) return JSON.parse(cached);
    localStorage.setItem(STORAGE_KEYS.memories, JSON.stringify(ENHANCED_MEMORIES));
    return ENHANCED_MEMORIES;
  }
}

export async function heartMemory(id) {
  try {
    return await safeFetch(apiUrl(`/api/memories/${id}/heart`), { method: 'POST' });
  } catch {
    const list = await fetchMemories();
    const updated = list.map((m) =>
      m._id === id || m.slug === id ? { ...m, hearts: (m.hearts || 0) + 1 } : m
    );
    localStorage.setItem(STORAGE_KEYS.memories, JSON.stringify(updated));
    return updated.find((m) => m._id === id || m.slug === id);
  }
}

export async function fetchNotes() {
  try {
    return await safeFetch(apiUrl('/api/notes'));
  } catch {
    const cached = localStorage.getItem(STORAGE_KEYS.notes);
    if (cached) return JSON.parse(cached);
    localStorage.setItem(STORAGE_KEYS.notes, JSON.stringify(DEFAULT_NOTES));
    return DEFAULT_NOTES;
  }
}

export async function createNote(payload) {
  try {
    return await safeFetch(apiUrl('/api/notes'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
  } catch {
    const existing = await fetchNotes();
    const created = {
      _id: `local-${Date.now()}`,
      ...payload,
      createdAt: new Date().toISOString(),
    };
    const updated = [created, ...existing];
    localStorage.setItem(STORAGE_KEYS.notes, JSON.stringify(updated));
    return created;
  }
}

export async function removeNote(id) {
  try {
    return await safeFetch(apiUrl(`/api/notes/${id}`), { method: 'DELETE' });
  } catch {
    const existing = await fetchNotes();
    const updated = existing.filter((n) => n._id !== id);
    localStorage.setItem(STORAGE_KEYS.notes, JSON.stringify(updated));
    return { deleted: true, id };
  }
}

export async function fetchProgress() {
  try {
    return await safeFetch(apiUrl('/api/progress'));
  } catch {
    const cached = localStorage.getItem(STORAGE_KEYS.progress);
    if (cached) return JSON.parse(cached);
    return { quizScore: 0, quizCompleted: false, solvedPuzzles: [], unlockedSecrets: [] };
  }
}

export async function saveQuizProgress(score, completed) {
  try {
    return await safeFetch(apiUrl('/api/progress/quiz'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ score, completed }),
    });
  } catch {
    const prog = await fetchProgress();
    prog.quizScore = Math.max(prog.quizScore || 0, score);
    prog.quizCompleted = prog.quizCompleted || completed;
    if (completed && !prog.unlockedSecrets.includes('quiz-letter')) {
      prog.unlockedSecrets.push('quiz-letter');
    }
    localStorage.setItem(STORAGE_KEYS.progress, JSON.stringify(prog));
    return prog;
  }
}

export async function savePuzzleProgress(puzzleId) {
  try {
    return await safeFetch(apiUrl('/api/progress/puzzle'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ puzzleId }),
    });
  } catch {
    const prog = await fetchProgress();
    if (!prog.solvedPuzzles.includes(puzzleId)) prog.solvedPuzzles.push(puzzleId);
    if (!prog.unlockedSecrets.includes(puzzleId)) prog.unlockedSecrets.push(puzzleId);
    localStorage.setItem(STORAGE_KEYS.progress, JSON.stringify(prog));
    return prog;
  }
}
