import React, { useState } from 'react';
import { DEEP_FLIRT_LINES, JOKES_FOR_TAMIMA } from '../data/content';

export default function FlirtAndJokes() {
  const [flirtIdx, setFlirtIdx] = useState(0);
  const [jokeIdx, setJokeIdx] = useState(0);
  const [showPunchline, setShowPunchline] = useState(false);

  const currentFlirt = DEEP_FLIRT_LINES[flirtIdx];
  const currentJoke = JOKES_FOR_TAMIMA[jokeIdx];

  return (
    <section id="flirt" data-chapter="flirt">
      <div className="container">
        <div className="section-header scroll-reveal">
          <span className="section-kicker">Blush &amp; Laugh</span>
          <h2 className="section-title">Deep Pickup Lines &amp; Late-Night Jokes</h2>
          <p className="section-subtitle">
            Half deep flirting, half cute jokes made just for Tamima—no clicking required to read
            them all below as you scroll.
          </p>
        </div>

        <div className="split-grid scroll-reveal">
          <div className="glass-card flirt-card">
            <div>
              <span className="memory-tag">
                {currentFlirt.tag} • Line {flirtIdx + 1}/{DEEP_FLIRT_LINES.length}
              </span>
              <p className="flirt-quote">“{currentFlirt.line}”</p>
              <p style={{ color: 'var(--gold)', fontStyle: 'italic', fontSize: '0.92rem' }}>
                ♪ “{currentFlirt.lyric}”
              </p>
            </div>
            <div style={{ marginTop: '1.25rem' }}>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => setFlirtIdx((prev) => (prev + 1) % DEEP_FLIRT_LINES.length)}
              >
                Next Pickup Line
              </button>
            </div>
          </div>

          <div
            className="glass-card flirt-card"
            style={{
              background: 'linear-gradient(155deg, rgba(246, 201, 120, 0.14), rgba(25, 16, 33, 0.88))',
            }}
          >
            <div>
              <span className="memory-tag">
                Comedy Corner • Joke {jokeIdx + 1}/{JOKES_FOR_TAMIMA.length}
              </span>
              <p className="flirt-quote">{currentJoke.setup}</p>
              {showPunchline && (
                <div className="tease-reply" style={{ marginTop: '0.5rem' }}>
                  {currentJoke.punchline}
                </div>
              )}
            </div>
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', marginTop: '1.25rem' }}>
              {!showPunchline && (
                <button
                  type="button"
                  className="btn btn-gold"
                  onClick={() => setShowPunchline(true)}
                >
                  Reveal Punchline
                </button>
              )}
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => {
                  setShowPunchline(false);
                  setJokeIdx((prev) => (prev + 1) % JOKES_FOR_TAMIMA.length);
                }}
              >
                Next Joke
              </button>
            </div>
          </div>
        </div>

        {/* All Deep Flirt Lines & Jokes opened smoothly on scroll — zero extra clicking */}
        <div className="scroll-deck-header scroll-reveal">
          <h3>Every Confession &amp; Joke, Opened As You Scroll</h3>
          <p>Read every single line Soyel wrote without clicking through them one by one.</p>
        </div>

        <div className="deck-grid">
          {DEEP_FLIRT_LINES.map((item, idx) => (
            <div
              key={item.tag + idx}
              className="glass-card deck-card scroll-reveal"
              style={{ transitionDelay: `${(idx % 3) * 65}ms` }}
            >
              <span className="memory-tag">{item.tag}</span>
              <p className="deck-line">“{item.line}”</p>
              <small className="deck-lyric">♪ “{item.lyric}”</small>
            </div>
          ))}
        </div>

        <div className="deck-grid" style={{ marginTop: '1.35rem' }}>
          {JOKES_FOR_TAMIMA.map((j, idx) => (
            <div
              key={j.setup}
              className="glass-card deck-card joke-deck-card scroll-reveal"
              style={{ transitionDelay: `${(idx % 3) * 65}ms` }}
            >
              <span className="memory-tag">Joke #{idx + 1}</span>
              <p className="deck-line" style={{ fontWeight: 600 }}>{j.setup}</p>
              <p className="deck-punchline">{j.punchline}</p>
            </div>
          ))}
        </div>

        <div className="lyric-ribbon scroll-reveal" style={{ marginTop: '2.5rem' }}>
          “Jaanu na main tujhme mera hissa hai kya, par ajnabi apna mujhe tu laga...”
          <small>Apnaa Mujhe Tu Lagaa • Sonu Nigam</small>
        </div>
      </div>
    </section>
  );
}
