/**
 * Background audio-only song queue player.
 * Plays only the famous-lines MP3 clips of each song one after another without fail.
 * No video, no synth tones — genuine vocal clips served from /audio/.
 */

const SONG_CLIPS = [
  {
    id: 'be-intehaan',
    src: '/audio/be-intehaan.mp3',
    title: 'Be Intehaan — Atif Aslam & Sunidhi Chauhan (Race 2)',
    famousTag: 'Famous Lines: "Suno na... Be Intehaan... Chhoo le mujhe is qadar"',
  },
  {
    id: 'tumhi-dekho-na',
    src: '/audio/tumhi-dekho-na.mp3',
    title: 'Tumhi Dekho Naa — Sonu Nigam & Alka Yagnik (KANK)',
    famousTag: 'Famous Lines: "Tumhi dekho na, yeh kya ho gaya..."',
  },
  {
    id: 'apna-mujhe-tu-laga',
    src: ' /audio/apnaa-mujhe-tu-lagaa.mp3'.trim(),
    title: 'Apnaa Mujhe Tu Lagaa — Sonu Nigam (1920: Evil Returns)',
    famousTag: 'Famous Lines: "Par ajnabi apna mujhe tu laga..."',
  },
];

class SongQueuePlayer {
  constructor() {
    this.audio = null;
    this.currentIdx = 0;
    this.isPlaying = false;
    this.currentTime = 0;
    this.duration = 0;
    this.onSongChange = null;
    this._initialized = false;
    this._switching = false;
    this._retryCount = 0;
  }

  init() {
    if (this._initialized) return;
    this._initialized = true;

    this.audio = new Audio();
    this.audio.preload = 'auto';
    this.audio.volume = 1.0;

    this.audio.addEventListener('ended', () => {
      this._advanceNext();
    });

    this.audio.addEventListener('timeupdate', () => {
      if (!this.audio) return;
      this.currentTime = this.audio.currentTime || 0;
      this.duration = Number.isFinite(this.audio.duration) ? this.audio.duration : 0;
      this._notify();
    });

    this.audio.addEventListener('loadedmetadata', () => {
      if (!this.audio) return;
      this.duration = Number.isFinite(this.audio.duration) ? this.audio.duration : 0;
      this._notify();
    });

    this.audio.addEventListener('playing', () => {
      this._switching = false;
      this.isPlaying = true;
      this._notify();
    });

    this.audio.addEventListener('pause', () => {
      if (!this._switching && !this.audio.ended) {
        this.isPlaying = false;
        this._notify();
      }
    });

    this.audio.addEventListener('error', () => {
      this._retryCount += 1;
      if (this._retryCount <= 1) {
        setTimeout(() => this._loadAndPlay(this.currentIdx), 400);
      } else {
        this._advanceNext();
      }
    });
  }

  _advanceNext() {
    this._retryCount = 0;
    this.currentIdx = (this.currentIdx + 1) % SONG_CLIPS.length;
    this._loadAndPlay(this.currentIdx);
  }

  _loadAndPlay(idx) {
    this.init();
    const clip = SONG_CLIPS[idx];
    if (!clip || !this.audio) return;

    this._switching = true;
    this.currentTime = 0;
    this.duration = 0;
    this.audio.src = clip.src;
    this.audio.load();
    this._notify();

    const playPromise = this.audio.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          this._switching = false;
          this.isPlaying = true;
          this._notify();
        })
        .catch(() => {
          this._switching = false;
          this.isPlaying = false;
          this._notify();
        });
    }
  }

  _notify() {
    if (!this.onSongChange) return;
    const clip = SONG_CLIPS[this.currentIdx];
    this.onSongChange({
      idx: this.currentIdx,
      title: clip ? clip.title : '',
      famousTag: clip ? clip.famousTag : '',
      isPlaying: this.isPlaying,
      currentTime: this.currentTime,
      duration: this.duration,
    });
  }

  startFromBeginning() {
    this.init();
    this.currentIdx = 0;
    this._retryCount = 0;
    this._loadAndPlay(0);
  }

  selectSong(idx) {
    if (idx < 0 || idx >= SONG_CLIPS.length) return;
    this._retryCount = 0;
    this.currentIdx = idx;
    this._loadAndPlay(idx);
  }

  toggle() {
    this.init();
    if (!this.audio.src) {
      this._loadAndPlay(this.currentIdx);
      return;
    }
    if (this.isPlaying) {
      this.audio.pause();
      this.isPlaying = false;
      this._notify();
    } else {
      this.audio
        .play()
        .then(() => {
          this.isPlaying = true;
          this._notify();
        })
        .catch(() => {});
    }
  }

  next() {
    this.init();
    this._advanceNext();
  }

  prev() {
    this.init();
    this._retryCount = 0;
    this.currentIdx = (this.currentIdx - 1 + SONG_CLIPS.length) % SONG_CLIPS.length;
    this._loadAndPlay(this.currentIdx);
  }
}

export const songQueue = new SongQueuePlayer();
export { SONG_CLIPS };
