import React, { useCallback, useEffect, useRef, useState } from 'react';
import FallingFlowersCanvas from './components/FallingFlowersCanvas';
import WelcomeOverlay from './components/WelcomeOverlay';
import HeroSection from './components/HeroSection';
import LoveTimer from './components/LoveTimer';
import MusicPlayer from './components/MusicPlayer';
import MemoryTimeline from './components/MemoryTimeline';
import PhotoGallery from './components/PhotoGallery';
import RomanticPromises from './components/RomanticPromises';
import FlirtQuiz from './components/FlirtQuiz';
import InteractivePuzzles from './components/InteractivePuzzles';
import FlirtAndJokes from './components/FlirtAndJokes';
import LoveNotesWall from './components/LoveNotesWall';
import SecretLetterModal, { LetterBody } from './components/SecretLetterModal';
import { ENHANCED_MEMORIES } from './data/content';
import { songQueue } from './utils/audioEngine';
import {
  fetchHealth,
  fetchMemories,
  heartMemory,
  fetchNotes,
  createNote,
  removeNote,
  fetchProgress,
  saveQuizProgress,
  savePuzzleProgress,
} from './utils/api';

const CHAPTER_LABELS = {
  hero: 'Welcome',
  timer: 'Our Clock',
  music: 'Our Songs',
  memories: 'Memories',
  gallery: '8 Frames',
  promises: 'Roses & Passes',
  quiz: 'Heart Quiz',
  games: 'Puzzles',
  flirt: 'Flirt & Jokes',
  letter: 'Love Letter',
  notes: 'Love Wall',
};

export default function App() {
  const [memories, setMemories] = useState(ENHANCED_MEMORIES);
  const [notes, setNotes] = useState([]);
  const [progress, setProgress] = useState({ unlockedSecrets: [] });
  const [dbMode, setDbMode] = useState('express-json-store');

  const [showWelcome, setShowWelcome] = useState(true);
  const [letterOpen, setLetterOpen] = useState(false);
  const [selectedPhotoIdx, setSelectedPhotoIdx] = useState(null);

  // Song Queue State
  const [songState, setSongState] = useState({
    idx: 0,
    title: 'Be Intehaan — Atif Aslam & Sunidhi Chauhan (Race 2)',
    famousTag: 'Famous Lines: "Suno na... Be Intehaan..."',
    isPlaying: false,
    currentTime: 0,
    duration: 0,
  });

  // Scroll-driven state (only updates when Tamima scrolls)
  const [activeChapter, setActiveChapter] = useState('hero');
  const [scrollPct, setScrollPct] = useState(0);

  const revealObserverRef = useRef(null);
  const chapterObserverRef = useRef(null);

  useEffect(() => {
    (async () => {
      const [health, mems, noteList, prog] = await Promise.all([
        fetchHealth(), fetchMemories(), fetchNotes(), fetchProgress(),
      ]);
      setDbMode(health.storage || health.dbMode || 'express-json-store');
      if (Array.isArray(mems) && mems.length > 0) setMemories(mems);
      if (Array.isArray(noteList)) setNotes(noteList);
      if (prog) setProgress(prog);
    })();
  }, []);

  useEffect(() => {
    songQueue.onSongChange = (nextState) => {
      setSongState(nextState);
    };
    return () => {
      songQueue.onSongChange = null;
    };
  }, []);

  useEffect(() => {
    if (showWelcome) return undefined;

    const handleScroll = () => {
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const pct = Math.min(100, Math.max(0, Math.round((window.scrollY / maxScroll) * 100)));
      setScrollPct(pct);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    const revealEls = document.querySelectorAll('.scroll-reveal');
    revealObserverRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.08 }
    );
    revealEls.forEach((el) => revealObserverRef.current.observe(el));

    const chapterEls = document.querySelectorAll('section[data-chapter]');
    chapterObserverRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const chapter = entry.target.getAttribute('data-chapter');
            if (chapter) setActiveChapter(chapter);
          }
        });
      },
      { threshold: 0.22 }
    );
    chapterEls.forEach((el) => chapterObserverRef.current.observe(el));

    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (revealObserverRef.current) revealObserverRef.current.disconnect();
      if (chapterObserverRef.current) chapterObserverRef.current.disconnect();
    };
  }, [showWelcome, memories.length]);

  const handleOneClickStart = useCallback(() => {
    songQueue.startFromBeginning();
    setShowWelcome(false);
  }, []);

  const handleHeart = async (id) => {
    const updated = await heartMemory(id);
    if (updated) {
      setMemories((prev) => prev.map((m) => (m._id === id || m.slug === id ? updated : m)));
      if (window.__triggerFlowerBurst) {
        window.__triggerFlowerBurst(window.innerWidth * 0.5, window.innerHeight * 0.5, 22);
      }
    }
  };

  const handleAddNote = async (payload) => {
    const created = await createNote(payload);
    if (created) {
      setNotes((prev) => [created, ...prev]);
      if (window.__triggerFlowerBurst) {
        window.__triggerFlowerBurst(window.innerWidth * 0.5, window.innerHeight * 0.6, 26);
      }
    }
  };

  const handleDeleteNote = async (id) => {
    await removeNote(id);
    setNotes((prev) => prev.filter((n) => n._id !== id));
  };

  const handleQuizComplete = async (score, completed) => {
    const updated = await saveQuizProgress(score, completed);
    if (updated) setProgress(updated);
  };

  const handlePuzzleSolved = async (puzzleId) => {
    const updated = await savePuzzleProgress(puzzleId);
    if (updated) setProgress(updated);
  };

  const unlockedCount = (progress.unlockedSecrets || []).length;
  const dockPct =
    songState.duration > 0
      ? Math.min(100, Math.round((songState.currentTime / songState.duration) * 100))
      : 0;

  return (
    <>
      <div className={`aurora-mesh chapter-${activeChapter}`} aria-hidden="true">
        <span className="aurora-orb orb-1" />
        <span className="aurora-orb orb-2" />
        <span className="aurora-orb orb-3" />
      </div>

      {/* Real hardware-accelerated falling flowers & petals physics canvas */}
      <FallingFlowersCanvas active />

      <WelcomeOverlay isOpen={showWelcome} onEnter={handleOneClickStart} />

      <div className="app-shell" data-chapter={activeChapter}>
        <header className="top-nav">
          <div className="scroll-progress-bar" style={{ width: `${scrollPct}%` }} />
          <div className="nav-inner">
            <div className="brand-mark">
              Soyel <span className="brand-heart">♥</span> Tamima
            </div>
            <nav className="nav-links">
              <a href="#timer" className={activeChapter === 'timer' ? 'active' : ''}>Clock</a>
              <a href="#music" className={activeChapter === 'music' ? 'active' : ''}>Songs</a>
              <a href="#memories" className={activeChapter === 'memories' ? 'active' : ''}>Memories</a>
              <a href="#gallery" className={activeChapter === 'gallery' ? 'active' : ''}>Photos</a>
              <a href="#promises" className={activeChapter === 'promises' ? 'active' : ''}>Roses</a>
              <a href="#quiz" className={activeChapter === 'quiz' ? 'active' : ''}>Quiz</a>
              <a href="#games" className={activeChapter === 'games' ? 'active' : ''}>Puzzles</a>
              <a href="#flirt" className={activeChapter === 'flirt' ? 'active' : ''}>Flirt &amp; Jokes</a>
              <a href="#letter" className={activeChapter === 'letter' ? 'active' : ''}>Letter</a>
              <a href="#notes" className={activeChapter === 'notes' ? 'active' : ''}>Notes</a>
            </nav>
            <span className="status-pill">
              ✿ {CHAPTER_LABELS[activeChapter] || 'Our Story'} • {scrollPct}%
            </span>
          </div>
        </header>

        <main>
          <section data-chapter="hero" style={{ padding: 0 }}>
            <div className="scroll-reveal visible">
              <HeroSection onOpenLetter={() => setLetterOpen(true)} unlockedCount={unlockedCount} />
            </div>
          </section>

          <LoveTimer />

          <MusicPlayer
            songIdx={songState.idx}
            songTitle={songState.title}
            isPlaying={songState.isPlaying}
            currentTime={songState.currentTime}
            duration={songState.duration}
            onToggle={() => songQueue.toggle()}
            onNext={() => songQueue.next()}
            onPrev={() => songQueue.prev()}
            onSelectSong={(idx) => songQueue.selectSong(idx)}
          />

          <MemoryTimeline memories={memories} onHeart={handleHeart} />

          <PhotoGallery selectedPhotoIdx={selectedPhotoIdx} onSelectPhoto={setSelectedPhotoIdx} />

          <RomanticPromises
            unlockedSecrets={progress.unlockedSecrets || []}
            onClaimCoupon={handlePuzzleSolved}
          />

          <section id="quiz-wrap" data-chapter="quiz" style={{ padding: 0 }}>
            <div className="scroll-reveal">
              <FlirtQuiz onComplete={handleQuizComplete} />
            </div>
          </section>

          <section id="games-wrap" data-chapter="games" style={{ padding: 0 }}>
            <div className="scroll-reveal">
              <InteractivePuzzles onPuzzleSolved={handlePuzzleSolved} />
            </div>
          </section>

          <FlirtAndJokes />

          <section id="letter" data-chapter="letter">
            <div className="container">
              <div
                className="glass-card keepsake-letter-card scroll-reveal"
                style={{ maxWidth: '840px', margin: '0 auto' }}
              >
                <LetterBody unlockedCount={unlockedCount} />
              </div>
            </div>
          </section>

          <section id="notes-wrap" data-chapter="notes" style={{ padding: 0 }}>
            <div className="scroll-reveal">
              <LoveNotesWall
                notes={notes}
                onAddNote={handleAddNote}
                onDeleteNote={handleDeleteNote}
                dbMode={dbMode}
              />
            </div>
          </section>
        </main>

        <footer className="footer scroll-reveal">
          <div className="script-signature" style={{ fontSize: '2.1rem', marginBottom: '0.25rem' }}>
            Soyel ♥ Tamima
          </div>
          <p style={{ fontFamily: 'var(--font-display)', fontSize: '1.22rem', color: 'var(--cream)' }}>
            Crafted with Be Intehaan Love — Forever &amp; Always
          </p>
          <p style={{ marginTop: '0.35rem', fontSize: '0.9rem', color: 'var(--gold)' }}>
            31st August 2006 • 20th October 2024 • 14th November 2024 • 14th November 2026
          </p>
        </footer>
      </div>

      {!showWelcome && (
        <div className="music-dock">
          <div className="dock-progress-line" style={{ width: `${dockPct}%` }} />
          <div className="music-dock-inner">
            <span className={`music-eq ${songState.isPlaying ? 'active' : ''}`}>
              <span /><span /><span /><span />
            </span>
            <div className="dock-song-info">
              <strong>♪ {songState.title}</strong>
              <small>
                Track {songState.idx + 1} of 3 • {songState.famousTag}
              </small>
            </div>
            <div className="dock-controls">
              <button type="button" title="Previous song" onClick={() => songQueue.prev()}>⏮</button>
              <button type="button" className="play-btn" title="Play / Pause" onClick={() => songQueue.toggle()}>
                {songState.isPlaying ? '⏸' : '▶'}
              </button>
              <button type="button" title="Next song" onClick={() => songQueue.next()}>⏭</button>
            </div>
          </div>
        </div>
      )}

      <SecretLetterModal
        isOpen={letterOpen}
        onClose={() => setLetterOpen(false)}
        unlockedCount={unlockedCount}
      />
    </>
  );
}
