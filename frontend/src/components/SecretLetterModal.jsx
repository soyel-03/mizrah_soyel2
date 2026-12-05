import React from 'react';

export function LetterBody({ unlockedCount }) {
  return (
    <div className="keepsake-letter-inner">
      <div className="wax-seal-row">
        <div className="wax-seal" aria-hidden="true">S ♥ T</div>
        <div>
          <span className="section-kicker" style={{ marginBottom: '0.2rem' }}>From Soyel To Tamima</span>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.6rem, 3vw, 2.1rem)' }}>
            A Letter Kept Just For You
          </h2>
        </div>
      </div>

      <p className="letter-salutation">My dearest Tamima,</p>
      <p className="letter-para">
        Even before 20th October 2024 made us official, and long after that shy plate of momos at
        Noodle Time on 14th November 2024, you’ve been my favorite part of every single day. The
        girl born on 31st August 2006 somehow walked into my life and turned ordinary days into
        memories I want to wear like that same shirt from 14th November 2026.
      </p>
      <p className="letter-para">
        I teased you with a miniature toy bike when you asked for my Duke—only because no matter
        what you ride or where we go, I want to be the one beside you, holding your hand and making
        you smile until your cheeks hurt.
      </p>
      <p className="letter-lyric">
        “Koi kasar na rahe, meri khabar na rahe, chhoo le mujhe is qadar, be intehaan.”
      </p>
      <div className="letter-signoff-row">
        <span className="script-signature">Always Yours, Soyel ♥</span>
        <span style={{ fontSize: '0.84rem', color: 'var(--muted)' }}>
          Moments &amp; coupons unlocked: {unlockedCount}
        </span>
      </div>
    </div>
  );
}

export default function SecretLetterModal({ isOpen, onClose, unlockedCount }) {
  if (!isOpen) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="glass-card modal-content keepsake-letter-card" onClick={(e) => e.stopPropagation()}>
        <LetterBody unlockedCount={unlockedCount} />
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '1.25rem' }}>
          <button type="button" className="btn btn-primary" onClick={onClose}>
            Keep Forever ♥
          </button>
        </div>
      </div>
    </div>
  );
}
