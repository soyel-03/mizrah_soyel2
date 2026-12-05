import React from 'react';

export default function HeroSection({ onOpenLetter, unlockedCount }) {
  return (
    <section className="hero-section" id="top">
      <div className="container hero-grid">
        <div>
          <div className="hero-badge">
            <span>For Tamima</span> • Crafted with Be Intehaan Love by Soyel
          </div>
          <div className="script-accent">Since 20th October 2024 — Always &amp; Forever</div>
          <h1 className="hero-title">
            Our Colorful Universe, <span className="accent">Soyel &amp; Tamima</span>
          </h1>
          <p className="hero-desc">
            From a shy first plate of momos at Noodle Time on 14th November 2024, to a sneaky toy
            bike surprise when you asked for my Duke, to meeting again on 14th November 2026 in the
            exact same shirt—every moment with you blooms brighter than yesterday.
          </p>

          <div className="hero-actions">
            <a href="#memories" className="btn btn-primary">
              Relive Our Memories
            </a>
            <a href="#promises" className="btn btn-secondary">
              Coupons &amp; Games ({unlockedCount} Unlocked)
            </a>
            <button type="button" className="btn btn-gold" onClick={onOpenLetter}>
              Read Soyel’s Letter
            </button>
          </div>

          <div className="date-pills">
            <div className="date-pill pill-rose">
              <strong>Birthday Queen</strong>
              31st August 2006
            </div>
            <div className="date-pill pill-coral">
              <strong>Anniversary</strong>
              20th October 2024
            </div>
            <div className="date-pill pill-violet">
              <strong>Noodle Time Day</strong>
              14th November 2024
            </div>
            <div className="date-pill pill-gold">
              <strong>Same-Shirt Reunion</strong>
              14th November 2026
            </div>
          </div>

          <div className="lyric-ribbon">
            “Be intehaan, be intehaan... Yun pyaar kar, be intehaan.”
            <small>Be Intehaan • Atif Aslam (Race 2)</small>
          </div>
        </div>

        <div className="hero-polaroid-stack">
          <div className="polaroid-mini">
            <img src="/photos/01-shoulder-smile.jpg" alt="Tamima smiling on Soyel's shoulder" />
            <span>My favorite view</span>
          </div>
          <div className="polaroid-mini">
            <img src="/photos/07-noodle-time-momo.jpg" alt="Tamima with momos" />
            <span>Momo Queen</span>
          </div>
          <div className="polaroid-mini">
            <img src="/photos/03-bougainvillea-cheeks.jpg" alt="Cheek pinch by the flowers" />
            <span>Pinching those cheeks</span>
          </div>
          <div className="polaroid-mini">
            <img src="/photos/04-feeding-moment-same-shirt.jpg" alt="Feeding moment in the same shirt" />
            <span>Same shirt, same heart</span>
          </div>
        </div>
      </div>
    </section>
  );
}
