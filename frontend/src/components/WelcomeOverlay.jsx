import React from 'react';

export default function WelcomeOverlay({ isOpen, onEnter }) {
  if (!isOpen) return null;

  const handleStart = (e) => {
    if (window.__triggerFlowerBurst) {
      window.__triggerFlowerBurst(e.clientX || window.innerWidth / 2, e.clientY || window.innerHeight / 2, 48);
    }
    onEnter();
  };

  return (
    <div className="welcome-overlay">
      <div className="glass-card welcome-card prismatic-border">
        <div className="welcome-floral-ring" aria-hidden="true">❀ ✿ ❁</div>
        <div className="hero-badge" style={{ margin: '0 auto 0.9rem' }}>
          For Tamima • From Soyel
        </div>
        <div className="script-accent-lg">My Favorite Love Story</div>
        <h1 className="hero-title" style={{ fontSize: 'clamp(2.1rem, 4.8vw, 3.35rem)' }}>
          Hey Tamima, <span className="accent">Bloom Into Our World</span>
        </h1>
        <p style={{ color: '#f7e6f0', margin: '0.9rem auto 1.5rem', maxWidth: '540px' }}>
          Tap once below to start the famous lines of our three songs playing one after another in
          the background (audio only)—then simply scroll through falling flowers as every chapter
          opens for you.
        </p>

        <button
          type="button"
          className="btn btn-primary welcome-cta"
          onClick={handleStart}
        >
          ✿ Open Soyel’s Surprise
        </button>

        <p style={{ marginTop: '1.1rem', fontSize: '0.86rem', color: 'var(--gold)' }}>
          ♪ Be Intehaan → Tumhi Dekho Naa → Apnaa Mujhe Tu Lagaa (Auto-Queue)
        </p>
      </div>
    </div>
  );
}
