import React, { useEffect } from 'react';
import { GALLERY_PHOTOS } from '../data/content';

export default function PhotoGallery({ selectedPhotoIdx, onSelectPhoto }) {
  const hasSelection = selectedPhotoIdx !== null && selectedPhotoIdx !== undefined;
  const selected = hasSelection ? GALLERY_PHOTOS[selectedPhotoIdx] : null;

  useEffect(() => {
    if (!hasSelection) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onSelectPhoto(null);
      else if (e.key === 'ArrowRight') onSelectPhoto((selectedPhotoIdx + 1) % GALLERY_PHOTOS.length);
      else if (e.key === 'ArrowLeft') {
        onSelectPhoto((selectedPhotoIdx - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [hasSelection, selectedPhotoIdx, onSelectPhoto]);

  return (
    <section id="gallery" data-chapter="gallery">
      <div className="container">
        <div className="section-header scroll-reveal">
          <span className="section-kicker">Captured Moments</span>
          <h2 className="section-title">Eight Frames of My Favorite Person</h2>
          <p className="section-subtitle">
            Every frame blooms into view as you scroll down—tap any photo to admire it up close
            with prev/next browsing.
          </p>
        </div>

        <div className="gallery-grid">
          {GALLERY_PHOTOS.map((photo, idx) => (
            <div
              key={photo.id}
              className="gallery-card scroll-reveal"
              style={{ transitionDelay: `${(idx % 4) * 70}ms` }}
              role="button"
              tabIndex={0}
              onClick={() => onSelectPhoto(idx)}
              onKeyDown={(e) => { if (e.key === 'Enter') onSelectPhoto(idx); }}
            >
              <div className="gallery-img-wrap">
                <img src={photo.url} alt={photo.title} loading="lazy" />
                <span className="gallery-frame-num">#{idx + 1}</span>
              </div>
              <div className="gallery-info">
                <h4>{photo.title}</h4>
                <p>{photo.caption}</p>
              </div>
            </div>
          ))}
        </div>

        {selected && (
          <div className="modal-backdrop" onClick={() => onSelectPhoto(null)}>
            <div className="glass-card modal-content" onClick={(e) => e.stopPropagation()}>
              <img
                src={selected.url}
                alt={selected.title}
                style={{
                  width: '100%',
                  maxHeight: '60vh',
                  objectFit: 'contain',
                  borderRadius: '16px',
                  background: '#160718',
                }}
              />
              <div style={{ marginTop: '1rem', textAlign: 'center' }}>
                <span className="memory-tag">
                  Frame {selectedPhotoIdx + 1} of {GALLERY_PHOTOS.length}
                </span>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.55rem' }}>
                  {selected.title}
                </h3>
                <p style={{ color: 'var(--muted)', margin: '0.4rem 0' }}>{selected.caption}</p>
                <p style={{ color: 'var(--gold)', fontStyle: 'italic' }}>♪ “{selected.lyric}”</p>
                <div style={{ display: 'flex', gap: '0.65rem', justifyContent: 'center', marginTop: '1.1rem', flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => onSelectPhoto((selectedPhotoIdx - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length)}
                  >
                    ← Previous Frame
                  </button>
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => onSelectPhoto(null)}
                  >
                    Close Frame
                  </button>
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => onSelectPhoto((selectedPhotoIdx + 1) % GALLERY_PHOTOS.length)}
                  >
                    Next Frame →
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
