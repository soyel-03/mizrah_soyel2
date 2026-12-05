import React from 'react';

export default function MemoryTimeline({ memories, onHeart }) {
  return (
    <section id="memories" data-chapter="memories">
      <div className="container">
        <div className="section-header scroll-reveal">
          <span className="section-kicker">Chapters Revealed As You Scroll</span>
          <h2 className="section-title">Moments I Never Want To Forget</h2>
          <p className="section-subtitle">
            Each memory opens one by one as you scroll down—every date, every nervous laugh, one
            tiny toy bike, and the shirt I wore twice just to feel that magic again.
          </p>
        </div>

        <div className="timeline-list">
          {memories.map((item, idx) => (
            <article
              key={item._id || item.slug}
              className={`glass-card memory-card scroll-reveal ${idx % 2 === 1 ? 'reverse' : ''}`}
            >
              <div className="memory-photo-wrap">
                <img src={item.photoUrl} alt={item.title} loading="lazy" />
              </div>
              <div>
                <span className="memory-tag">
                  Chapter {idx + 1} • {item.dateLabel} • {item.tag}
                </span>
                <h3 className="memory-title">{item.title}</h3>
                <p className="memory-story">{item.story}</p>
                {item.lyricQuote && (
                  <p className="memory-lyric">♪ “{item.lyricQuote}”</p>
                )}
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => onHeart(item._id || item.slug)}
                >
                  ♥ Send Love ({item.hearts || 0})
                </button>
              </div>
            </article>
          ))}
        </div>

        <div className="lyric-ribbon scroll-reveal" style={{ marginTop: '2.5rem' }}>
          “Tumhi dekho na, yeh kya ho gaya, tumhara hoon main aur tum meri...”
          <small>Tumhi Dekho Naa • Kabhi Alvida Naa Kehna</small>
        </div>
      </div>
    </section>
  );
}
