(function () {
  "use strict";

  let ctx = null;
  let sfxEnabled = true;
  let musicEnabled = false;
  let adMuted = false;
  let musicTimer = null;
  let noteIndex = 0;

  // Pentatonic musicbox melody (Hz)
  const MELODY = [523.25, 587.33, 659.25, 783.99, 659.25, 587.33, 523.25, 392.0, 440.0, 523.25, 659.25, 587.33];

  try {
    const savedSfx = localStorage.getItem("gomoku_sfx");
    if (savedSfx === "0") sfxEnabled = false;
  } catch (_) {}

  function ensureCtx() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) ctx = new AC();
    }
    if (ctx && ctx.state === "suspended") {
      ctx.resume().catch(function () {});
    }
    return ctx;
  }

  function playTone(freq, duration, type, gainPeak, delay) {
    if (!sfxEnabled || adMuted) return;
    const ac = ensureCtx();
    if (!ac) return;
    const start = ac.currentTime + (delay || 0);
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = type || "sine";
    osc.frequency.setValueAtTime(freq, start);
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(gainPeak || 0.14, start + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    osc.connect(gain);
    gain.connect(ac.destination);
    osc.start(start);
    osc.stop(start + duration + 0.02);
  }

  function playStone(seat) {
    const base = seat === 0 ? 220 : 285;
    const jitter = (Math.random() - 0.5) * 18;
    playTone(base + jitter, 0.09, "triangle", 0.18, 0);
    playTone((base + jitter) * 2.1, 0.045, "sine", 0.08, 0.005);
  }

  function playWin() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    for (let i = 0; i < notes.length; i++) {
      playTone(notes[i], 0.28, "triangle", 0.14, i * 0.09);
    }
  }

  function playHint() {
    playTone(698.46, 0.14, "sine", 0.12, 0);
    playTone(880.0, 0.18, "sine", 0.12, 0.07);
  }

  function playError() {
    playTone(150, 0.12, "sawtooth", 0.07, 0);
  }

  function startMusicLoop() {
    stopMusicLoop();
    if (!musicEnabled || adMuted) return;
    musicTimer = window.setInterval(function () {
      if (!musicEnabled || adMuted) return;
      const ac = ensureCtx();
      if (!ac) return;
      const freq = MELODY[noteIndex % MELODY.length];
      noteIndex += 1;
      const start = ac.currentTime;
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(0.045, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.65);
      osc.connect(gain);
      gain.connect(ac.destination);
      osc.start(start);
      osc.stop(start + 0.7);
    }, 680);
  }

  function stopMusicLoop() {
    if (musicTimer !== null) {
      window.clearInterval(musicTimer);
      musicTimer = null;
    }
  }

  window.GomokuAudio = {
    playStone: playStone,
    playWin: playWin,
    playHint: playHint,
    playError: playError,
    isSfxEnabled: function () { return sfxEnabled; },
    isMusicEnabled: function () { return musicEnabled; },
    toggleSfx: function () {
      sfxEnabled = !sfxEnabled;
      try { localStorage.setItem("gomoku_sfx", sfxEnabled ? "1" : "0"); } catch (_) {}
      if (sfxEnabled) playTone(520, 0.08, "sine", 0.1, 0);
      return sfxEnabled;
    },
    toggleMusic: function () {
      musicEnabled = !musicEnabled;
      if (musicEnabled) {
        ensureCtx();
        startMusicLoop();
      } else {
        stopMusicLoop();
      }
      return musicEnabled;
    },
    setAdMuted: function (muted) {
      adMuted = Boolean(muted);
      if (adMuted) stopMusicLoop();
      else if (musicEnabled) startMusicLoop();
    },
  };
})();
