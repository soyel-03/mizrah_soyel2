import React, { useEffect, useState } from 'react';
import { COUPLE_PROFILE } from '../data/content';

function computeTimeParts(startIso) {
  const start = new Date(startIso).getTime();
  const now = Date.now();
  const diff = Math.max(0, now - start);

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return { days, hours, minutes, seconds };
}

function daysUntilNext(monthZeroIndexed, day) {
  const now = new Date();
  let next = new Date(now.getFullYear(), monthZeroIndexed, day, 0, 0, 0);
  if (next < now) {
    next = new Date(now.getFullYear() + 1, monthZeroIndexed, day, 0, 0, 0);
  }
  return Math.ceil((next.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
}

export default function LoveTimer() {
  const [elapsed, setElapsed] = useState(() => computeTimeParts(COUPLE_PROFILE.anniversary));
  const [meetDays, setMeetDays] = useState(() => computeTimeParts(COUPLE_PROFILE.firstMeet).days);

  useEffect(() => {
    const interval = setInterval(() => {
      setElapsed(computeTimeParts(COUPLE_PROFILE.anniversary));
      setMeetDays(computeTimeParts(COUPLE_PROFILE.firstMeet).days);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const daysToBday = daysUntilNext(7, 31); // August 31
  const daysToAnniv = daysUntilNext(9, 20); // October 20

  return (
    <section id="timer" data-chapter="timer">
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">Every Second Counts</span>
          <h2 className="section-title">How Long You’ve Owned My Heart</h2>
          <p className="section-subtitle">
            Ticking live since our anniversary on 20th October 2024—and honestly, every single
            second with you still flies by too fast.
          </p>
        </div>

        <div className="glass-card">
          <div className="timer-grid">
            <div className="timer-box">
              <div className="timer-num">{elapsed.days}</div>
              <div className="timer-label">Days Together</div>
            </div>
            <div className="timer-box">
              <div className="timer-num">{String(elapsed.hours).padStart(2, '0')}</div>
              <div className="timer-label">Hours</div>
            </div>
            <div className="timer-box">
              <div className="timer-num">{String(elapsed.minutes).padStart(2, '0')}</div>
              <div className="timer-label">Minutes</div>
            </div>
            <div className="timer-box">
              <div className="timer-num">{String(elapsed.seconds).padStart(2, '0')}</div>
              <div className="timer-label">Seconds</div>
            </div>
          </div>

          <div className="milestone-badges">
            <div className="milestone-chip">
              <h4>Tamima’s Next Birthday (31 Aug)</h4>
              <p>{daysToBday} days until we spoil the girl born in 2006</p>
            </div>
            <div className="milestone-chip">
              <h4>Next Anniversary (20 Oct)</h4>
              <p>{daysToAnniv} days to our next milestone</p>
            </div>
            <div className="milestone-chip">
              <h4>Since Noodle Time (14 Nov 2024)</h4>
              <p>{meetDays} days since that first hand-fed momo</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
