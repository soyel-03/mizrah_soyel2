import React, { useState } from 'react';
import { SONGS } from '../data/content';

export default function LoveNotesWall({ notes, onAddNote, onDeleteNote, dbMode }) {
  const [author, setAuthor] = useState('Tamima');
  const [mood, setMood] = useState('Be Intehaan Mood');
  const [songQuote, setSongQuote] = useState(SONGS[0].lines[1]);
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!message.trim()) return;
    setSubmitting(true);
    try {
      await onAddNote({ author, mood, songQuote, message: message.trim() });
      setMessage('');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="notes">
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">Saved Forever ({dbMode})</span>
          <h2 className="section-title">Our Shared Love Notes Wall</h2>
          <p className="section-subtitle">
            Leave a sweet note, a Duke ride demand, or a momo date reminder—persisted via our
            Node.js &amp; Express backend.
          </p>
        </div>

        <div className="notes-layout">
          <form className="glass-card" onSubmit={handleSubmit}>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', marginBottom: '1rem' }}>
              Pin a Note
            </h3>

            <div className="form-group">
              <label htmlFor="note-author">From</label>
              <select
                id="note-author"
                className="form-control"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
              >
                <option value="Tamima">Tamima</option>
                <option value="Soyel">Soyel</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="note-mood">Mood</label>
              <select
                id="note-mood"
                className="form-control"
                value={mood}
                onChange={(e) => setMood(e.target.value)}
              >
                <option value="Be Intehaan Mood">Be Intehaan Mood</option>
                <option value="Wanting the Real Duke">Wanting the Real Duke</option>
                <option value="Craving Momos at Noodle Time">Craving Momos at Noodle Time</option>
                <option value="Missing Your Hug">Missing Your Hug</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="note-lyric">Attach Song Line</label>
              <select
                id="note-lyric"
                className="form-control"
                value={songQuote}
                onChange={(e) => setSongQuote(e.target.value)}
              >
                {SONGS.flatMap((s) =>
                  s.lines.map((line) => (
                    <option key={line} value={line}>
                      {s.title}: “{line.slice(0, 48)}...”
                    </option>
                  ))
                )}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="note-msg">Your Message</label>
              <textarea
                id="note-msg"
                rows={4}
                className="form-control"
                placeholder="Write something cute, flirty, or unforgettable..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="btn btn-primary" disabled={submitting}>
              {submitting ? 'Saving...' : 'Post Love Note'}
            </button>
          </form>

          <div className="glass-card">
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', marginBottom: '1rem' }}>
              Pinned Notes ({notes.length})
            </h3>
            <div className="notes-list">
              {notes.map((n) => (
                <div key={n._id} className="note-item">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.45rem' }}>
                    <strong style={{ color: 'var(--gold)' }}>
                      {n.author} • {n.mood}
                    </strong>
                    <button
                      type="button"
                      onClick={() => onDeleteNote(n._id)}
                      style={{
                        background: 'transparent',
                        border: 'none',
                        color: '#cc9eb2',
                        cursor: 'pointer',
                        fontSize: '0.82rem',
                      }}
                    >
                      Remove
                    </button>
                  </div>
                  <p style={{ marginBottom: '0.45rem' }}>{n.message}</p>
                  {n.songQuote && (
                    <small style={{ color: '#ffb5ca', fontStyle: 'italic' }}>♪ “{n.songQuote}”</small>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
