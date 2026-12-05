import React, { useState } from 'react';

const LOVE_COUPONS = [
  {
    id: 'coupon-duke',
    title: 'Real KTM Duke Backseat Pass',
    badge: 'No Toy Bike This Time',
    desc: 'Redeem anytime for a long evening ride holding onto Soyel tight—zero toy bikes allowed.',
    accent: 'coupon-rose',
  },
  {
    id: 'coupon-momo',
    title: 'Noodle Time Momo Feast',
    badge: 'Hand-Fed Edition',
    desc: 'Soyel owes you a whole plate of hot momos and will blush on demand just like 14th Nov 2024.',
    accent: 'coupon-coral',
  },
  {
    id: 'coupon-shirt',
    title: 'Same-Shirt Anniversary Date',
    badge: '14th Nov Tradition',
    desc: 'Soyel wears the iconic striped shirt again and plans a surprise dinner of your choice.',
    accent: 'coupon-violet',
  },
  {
    id: 'coupon-hug',
    title: 'Unlimited Emergency Hugs',
    badge: 'Never Expires',
    desc: 'Valid 24/7 whenever life gets tiring—redeem for forehead kisses, cheeks pinches, and quiet comfort.',
    accent: 'coupon-gold',
  },
];

export default function RomanticPromises({ unlockedSecrets = [], onClaimCoupon }) {
  const [roseCount, setRoseCount] = useState(14);
  const [roseStatus, setRoseStatus] = useState('');

  const handleRoseShower = (e) => {
    const next = roseCount + 1;
    setRoseCount(next);
    setRoseStatus(`You bloomed rose #${next} for us — look at those petals falling for you!`);
    if (window.__triggerFlowerBurst) {
      const rect = e.currentTarget.getBoundingClientRect();
      window.__triggerFlowerBurst(rect.left + rect.width / 2, rect.top, 42);
    }
  };

  const handleCouponClick = (id, e) => {
    onClaimCoupon(id);
    if (window.__triggerFlowerBurst) {
      const rect = e.currentTarget.getBoundingClientRect();
      window.__triggerFlowerBurst(rect.left + rect.width / 2, rect.top, 30);
    }
  };

  return (
    <section id="promises" data-chapter="promises">
      <div className="container">
        <div className="section-header scroll-reveal">
          <span className="section-kicker">Keepsakes Made With Effort</span>
          <h2 className="section-title">Roses &amp; Love Coupons Just For Tamima</h2>
          <p className="section-subtitle">
            Shower the screen in fresh blossoms whenever you smile, or stamp our forever date
            coupons below.
          </p>
        </div>

        {/* Interactive Bouquet Shower Banner */}
        <div className="glass-card bouquet-banner scroll-reveal">
          <div className="bouquet-text">
            <span className="script-tag">Blossoms in Full Bloom</span>
            <h3>Tap to Shower Tamima With Fresh Falling Petals</h3>
            <p>
              Roses &amp; blossoms shared today: <strong style={{ color: 'var(--gold)' }}>{roseCount}</strong>
              {roseStatus ? ` • ${roseStatus}` : ''}
            </p>
          </div>
          <button type="button" className="btn btn-primary btn-glow-lg" onClick={handleRoseShower}>
            ❀ Shower Petals For Us
          </button>
        </div>

        {/* Redeemable Love Coupons */}
        <div className="coupons-grid">
          {LOVE_COUPONS.map((c, idx) => {
            const claimed = unlockedSecrets.includes(c.id);
            return (
              <div
                key={c.id}
                className={`glass-card coupon-card ${c.accent} scroll-reveal ${claimed ? 'claimed' : ''}`}
                style={{ transitionDelay: `${idx * 75}ms` }}
              >
                <div className="coupon-top">
                  <span className="coupon-badge">{c.badge}</span>
                  {claimed && <span className="coupon-stamp">CLAIMED ♥</span>}
                </div>
                <h3 className="coupon-title">{c.title}</h3>
                <p className="coupon-desc">{c.desc}</p>
                <button
                  type="button"
                  className={`btn ${claimed ? 'btn-gold' : 'btn-secondary'}`}
                  onClick={(e) => handleCouponClick(c.id, e)}
                >
                  {claimed ? '♥ Forever Valid' : 'Stamp & Claim Pass'}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
