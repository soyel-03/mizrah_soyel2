import React, { useState } from 'react';
import { QUIZ_QUESTIONS } from '../data/content';

export default function FlirtQuiz({ onComplete }) {
  const [step, setStep] = useState(0);
  const [selectedIdx, setSelectedIdx] = useState(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const current = QUIZ_QUESTIONS[step];

  const handleChoose = (optIdx) => {
    if (selectedIdx !== null) return;
    setSelectedIdx(optIdx);
    const chosen = current.options[optIdx];
    const nextScore = chosen.isCorrect ? score + 1 : score;
    if (chosen.isCorrect) {
      setScore(nextScore);
      if (window.__triggerFlowerBurst) {
        window.__triggerFlowerBurst(window.innerWidth * 0.5, window.innerHeight * 0.45, 28);
      }
    }

    if (step === QUIZ_QUESTIONS.length - 1) {
      onComplete(nextScore, true);
      if (window.__triggerFlowerBurst) {
        window.__triggerFlowerBurst(window.innerWidth * 0.5, window.innerHeight * 0.4, 48);
      }
    }
  };

  const handleNext = () => {
    if (step + 1 < QUIZ_QUESTIONS.length) {
      setStep(step + 1);
      setSelectedIdx(null);
    } else {
      setFinished(true);
    }
  };

  const handleRestart = () => {
    setStep(0);
    setSelectedIdx(null);
    setScore(0);
    setFinished(false);
  };

  return (
    <section id="quiz">
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">Playful Teasing</span>
          <h2 className="section-title">How Well Do You Know Soyel’s Heart, Tamima?</h2>
          <p className="section-subtitle">
            Every option—right or cheeky—comes with a confession or a pickup line made just for
            you.
          </p>
        </div>

        <div className="glass-card quiz-box">
          {!finished ? (
            <>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--gold)', fontSize: '0.88rem', marginBottom: '0.85rem' }}>
                <span>
                  Question {step + 1} of {QUIZ_QUESTIONS.length}
                </span>
                <span>Score: {score}</span>
              </div>

              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.42rem' }}>
                {current.question}
              </h3>

              <div className="quiz-options">
                {current.options.map((opt, idx) => {
                  let cls = 'quiz-option';
                  if (selectedIdx !== null && idx === selectedIdx) {
                    cls += opt.isCorrect ? ' selected-right' : ' selected-wrong';
                  }
                  return (
                    <button
                      type="button"
                      key={opt.text}
                      className={cls}
                      disabled={selectedIdx !== null}
                      onClick={() => handleChoose(idx)}
                    >
                      {opt.text}
                    </button>
                  );
                })}
              </div>

              {selectedIdx !== null && (
                <div className="tease-reply">
                  <strong>Soyel says:</strong> {current.options[selectedIdx].reply}
                  <div style={{ marginTop: '0.9rem' }}>
                    <button type="button" className="btn btn-primary" onClick={handleNext}>
                      {step + 1 < QUIZ_QUESTIONS.length ? 'Next Question' : 'See My Verdict'}
                    </button>
                  </div>
                </div>
              )}
            </>
          ) : (
            <div style={{ textAlign: 'center', padding: '1rem 0' }}>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.85rem', color: 'var(--gold)' }}>
                You Scored {score} / {QUIZ_QUESTIONS.length}!
              </h3>
              <p style={{ margin: '1rem auto', maxWidth: '540px', color: '#f3dce7' }}>
                Whether you got every answer right or just picked options to tease me—you still
                have 100% of my heart, Tamima. Secret Love Letter unlocked!
              </p>
              <p style={{ fontStyle: 'italic', color: '#ffb5ca', marginBottom: '1.25rem' }}>
                “Jaanu na main tujhme mera hissa hai kya, par ajnabi apna mujhe tu laga...”
              </p>
              <button type="button" className="btn btn-secondary" onClick={handleRestart}>
                Play Again &amp; Try Cheeky Answers
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
