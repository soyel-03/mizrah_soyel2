import React from 'react';
import { SONGS } from '../data/content';

function fmtTime(sec) {
  const s = Math.max(0, Math.floor(sec || 0));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

export default function MusicPlayer({
  songIdx,
  isPlaying,
  currentTime,
  duration,
  onToggle,
  onNext,
  onPrev,
  onSelectSong,
}) {
  const currentSong = SONGS[songIdx] || SONGS[0];
  const pct = duration > 0 ? Math.min(100, Math.round((currentTime / duration) * 100)) : 0;

  return (
    <section id="music" data-chapter="music">
      <div className="container">
        <div className="section-header scroll-reveal">
          <span className="section-kicker">Playing Automatically One By One</span>
          <h2 className="section-title">Songs That Sound Like Us</h2>
          <p className="section-subtitle">
            Only the most famous lines from each song play smoothly in the background (audio only,
            no video)—automatically flowing from track 1 to 2 to 3 without you clicking a thing.
          </p>
        </div>

        <div className="glass-card music-layout scroll-reveal">
          <div className="vinyl-stage">
            <div className={`vinyl-disc ${isPlaying ? 'spinning' : ''}`} />
            <div style={{ textAlign: 'center', width: '100%' }}>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.45rem' }}>
                {currentSong.title}
              </h3>
              <p style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>
                {currentSong.artist} • <em>{currentSong.movie}</em>
              </p>
              <p style={{ color: 'var(--gold)', fontSize: '0.84rem', marginTop: '0.4rem' }}>
                {isPlaying ? 'Now Playing Famous Lines' : 'Paused'} — Song {songIdx + 1} of 3
              </p>

              <div className="audio-progress-wrap">
                <div className="audio-progress-track">
                  <div className="audio-progress-fill" style={{ width: `${pct}%` }} />
                </div>
                <div className="audio-progress-times">
                  <span>{fmtTime(currentTime)}</span>
                  <span>{duration > 0 ? fmtTime(duration) : 'Famous Clip'}</span>
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap', justifyContent: 'center' }}>
              <button type="button" className="btn btn-secondary" onClick={onPrev}>⏮ Prev</button>
              <button type="button" className="btn btn-primary" onClick={onToggle}>
                {isPlaying ? '⏸ Pause' : '▶ Play'}
              </button>
              <button type="button" className="btn btn-secondary" onClick={onNext}>Next ⏭</button>
            </div>
          </div>

          <div>
            <div className="song-tabs">
              {SONGS.map((song, idx) => (
                <button
                  type="button"
                  key={song.id}
                  onClick={() => onSelectSong(idx)}
                  className={`song-tab ${idx === songIdx ? 'active' : ''}`}
                >
                  <h4>{idx + 1}. {song.title} {idx === songIdx && isPlaying ? '♪' : ''}</h4>
                  <span>{song.artist} ({song.movie}) — {song.mood}</span>
                </button>
              ))}
            </div>

            <div className="lyric-box">
              <div style={{ fontSize: '0.78rem', color: 'var(--gold)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '0.5rem' }}>
                Most Demanded Lines Playing Now
              </div>
              {currentSong.lines.map((line) => (
                <p key={line} className="lyric-line">“{line}”</p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
