import React, { useState } from 'react';
import { GALLERY_PHOTOS, WORD_PUZZLES } from '../data/content';

function createSolvableBoard() {
  // Start from solved [0..7, 8] (8 = blank) and make 28 valid random moves so it is 100% solvable
  const board = [0, 1, 2, 3, 4, 5, 6, 7, 8];
  let blank = 8;
  for (let i = 0; i < 28; i += 1) {
    const row = Math.floor(blank / 3);
    const col = blank % 3;
    const neighbors = [];
    if (row > 0) neighbors.push(blank - 3);
    if (row < 2) neighbors.push(blank + 3);
    if (col > 0) neighbors.push(blank - 1);
    if (col < 2) neighbors.push(blank + 1);
    const pick = neighbors[Math.floor(Math.random() * neighbors.length)];
    [board[blank], board[pick]] = [board[pick], board[blank]];
    blank = pick;
  }
  return board;
}

const isSolved = (board) => board.every((val, idx) => val === idx);

export default function InteractivePuzzles({ onPuzzleSolved }) {
  // 1. Sliding Photo Puzzle State
  const [photoIdx, setPhotoIdx] = useState(3);
  const [board, setBoard] = useState(() => createSolvableBoard());
  const [moves, setMoves] = useState(0);
  const [slideDone, setSlideDone] = useState(false);

  // 2. Word Cipher State
  const [wordIdx, setWordIdx] = useState(0);
  const [guess, setGuess] = useState('');
  const [solvedWords, setSolvedWords] = useState([]);
  const [wordMsg, setWordMsg] = useState('');

  // 3. Playful Dodge Button State
  const [dodgePos, setDodgePos] = useState({ x: 0, y: 0 });
  const [dodgeCount, setDodgeCount] = useState(0);
  const [surrendered, setSurrendered] = useState(false);

  const puzzlePhoto = GALLERY_PHOTOS[photoIdx].url;
  const activeWord = WORD_PUZZLES[wordIdx];

  const handleTileClick = (idx) => {
    if (slideDone) return;
    const blank = board.indexOf(8);
    const r1 = Math.floor(idx / 3);
    const c1 = idx % 3;
    const r2 = Math.floor(blank / 3);
    const c2 = blank % 3;
    if (Math.abs(r1 - r2) + Math.abs(c1 - c2) !== 1) return;

    const next = [...board];
    [next[idx], next[blank]] = [next[blank], next[idx]];
    setBoard(next);
    setMoves((m) => m + 1);

    if (isSolved(next)) {
      setSlideDone(true);
      onPuzzleSolved('photo-puzzle');
      if (window.__triggerFlowerBurst) {
        window.__triggerFlowerBurst(window.innerWidth * 0.4, window.innerHeight * 0.45, 40);
      }
    }
  };

  const resetSlide = (nextPhoto = photoIdx) => {
    setPhotoIdx(nextPhoto);
    setBoard(createSolvableBoard());
    setMoves(0);
    setSlideDone(false);
  };

  const handleWordSubmit = (e) => {
    e.preventDefault();
    const cleaned = guess.trim().toUpperCase();
    if (!cleaned) return;
    if (cleaned === activeWord.answer) {
      if (!solvedWords.includes(activeWord.id)) {
        setSolvedWords((prev) => [...prev, activeWord.id]);
      }
      setWordMsg(activeWord.rewardLine);
      onPuzzleSolved(activeWord.id);
      setGuess('');
      if (window.__triggerFlowerBurst) {
        window.__triggerFlowerBurst(window.innerWidth * 0.6, window.innerHeight * 0.45, 30);
      }
    } else {
      setWordMsg(
        'Ooh close, gorgeous! Think of Noodle Time, momos, my Duke, or Atif Aslam—and try again!'
      );
    }
  };

  const dodgeExcuses = [
    'Nice try, Miss Tamima!',
    'Nope, you know you’re feeding me momos!',
    'That button ran faster than my Duke!',
    'Okay stop chasing "No", you already stole my heart!',
  ];

  const moveNoButton = () => {
    const x = Math.round((Math.random() - 0.5) * 210);
    const y = Math.round((Math.random() - 0.5) * 75);
    setDodgePos({ x, y });
    setDodgeCount((c) => c + 1);
  };

  return (
    <section id="games">
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">Interactive Puzzles</span>
          <h2 className="section-title">Solve &amp; Unlock Deep Confessions</h2>
          <p className="section-subtitle">
            Piece our memory back together, crack the love ciphers, and see if you can even click
            “No” on me.
          </p>
        </div>

        <div className="puzzles-grid">
          {/* Sliding Photo Puzzle */}
          <div className="glass-card" style={{ textAlign: 'center' }}>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.45rem' }}>
              1. Unscramble Our Memory
            </h3>
            <p style={{ color: 'var(--muted)', fontSize: '0.9rem', marginTop: '0.35rem' }}>
              Slide the tiles next to the empty square. Moves: <strong>{moves}</strong>
            </p>

            <div className="slide-board">
              {board.map((tileVal, idx) => {
                if (tileVal === 8) {
                  return <div key={`blank-${idx}`} className="slide-tile blank" />;
                }
                const origRow = Math.floor(tileVal / 3);
                const origCol = tileVal % 3;
                return (
                  <button
                    type="button"
                    key={`tile-${tileVal}`}
                    className="slide-tile"
                    onClick={() => handleTileClick(idx)}
                    style={{
                      backgroundImage: `url(${puzzlePhoto})`,
                      backgroundPosition: `${origCol * 50}% ${origRow * 50}%`,
                    }}
                    aria-label={`Puzzle tile ${tileVal + 1}`}
                  />
                );
              })}
            </div>

            {slideDone && (
              <div className="tease-reply" style={{ marginBottom: '1rem' }}>
                You fixed the picture in {moves} moves! Just like you fixed my shyness at Noodle
                Time. Look at you—effortlessly breathtaking.
              </div>
            )}

            <div style={{ display: 'flex', gap: '0.6rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <button type="button" className="btn btn-secondary" onClick={() => resetSlide(photoIdx)}>
                Shuffle Again
              </button>
              <button
                type="button"
                className="btn btn-gold"
                onClick={() => resetSlide((photoIdx + 1) % GALLERY_PHOTOS.length)}
              >
                Switch Photo
              </button>
            </div>
          </div>

          {/* Word Cipher + Dodge Tease */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
            <div className="glass-card">
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.45rem' }}>
                2. Love Cipher ({solvedWords.length}/{WORD_PUZZLES.length} Cracked)
              </h3>
              <p style={{ color: 'var(--gold)', fontSize: '0.9rem', margin: '0.5rem 0' }}>
                Clue: {activeWord.hint}
              </p>
              <p style={{ letterSpacing: '0.2em', fontWeight: 700, color: '#ffb5ca', marginBottom: '0.85rem' }}>
                Scrambled:{' '}
                {activeWord.answer
                  .split('')
                  .sort()
                  .join(' ')}
              </p>

              <form onSubmit={handleWordSubmit} style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
                <input
                  type="text"
                  className="form-control"
                  style={{ flex: 1, minWidth: '170px' }}
                  placeholder="Type your answer..."
                  value={guess}
                  onChange={(e) => setGuess(e.target.value)}
                />
                <button type="submit" className="btn btn-primary">
                  Unlock
                </button>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => {
                    setWordIdx((wordIdx + 1) % WORD_PUZZLES.length);
                    setWordMsg('');
                    setGuess('');
                  }}
                >
                  Next Clue
                </button>
              </form>

              {wordMsg && (
                <div className="tease-reply" style={{ marginTop: '0.9rem' }}>
                  {wordMsg}
                </div>
              )}
            </div>

            <div className="glass-card">
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem' }}>
                3. Tease Trap: Will You Keep Feeding Soyel Momos Forever?
              </h3>
              <div className="dodge-arena">
                {!surrendered ? (
                  <>
                    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap', justifyContent: 'center' }}>
                      <button
                        type="button"
                        className="btn btn-primary"
                        onClick={() => {
                          setSurrendered(true);
                          onPuzzleSolved('tease-trap');
                          if (window.__triggerFlowerBurst) {
                            window.__triggerFlowerBurst(window.innerWidth * 0.55, window.innerHeight * 0.5, 36);
                          }
                        }}
                      >
                        Yes, Always!
                      </button>
                      <button
                        type="button"
                        className="btn btn-secondary"
                        onMouseEnter={moveNoButton}
                        onClick={moveNoButton}
                        style={{
                          transform: `translate(${dodgePos.x}px, ${dodgePos.y}px)`,
                          transition: 'transform 0.15s ease',
                        }}
                      >
                        No, Eat Yourself!
                      </button>
                    </div>
                    {dodgeCount > 0 && (
                      <small style={{ color: 'var(--gold)' }}>
                        {dodgeExcuses[(dodgeCount - 1) % dodgeExcuses.length]}
                      </small>
                    )}
                  </>
                ) : (
                  <div style={{ textAlign: 'center', color: '#ffe5ee' }}>
                    <strong>Deal Sealed!</strong> Unlimited momo dates + real Duke rides unlocked
                    for Tamima.
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
