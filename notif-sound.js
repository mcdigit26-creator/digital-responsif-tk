// Suara Notifikasi Pesan Masuk Bawaan (Embedded WAV, Offline-Ready)
// Pengasuhan Digital Responsif — TK Bina Bangsa 2
(function () {
  const NOTIF_WAV_DATA_URI = 'data:audio/wav;base64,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';
  let audioEl = null;
  let unlocked = false;
  let sharedCtx = null;

  function getEl() {
    if (!audioEl) {
      audioEl = new Audio(NOTIF_WAV_DATA_URI);
      audioEl.preload = 'auto';
      audioEl.setAttribute('playsinline', '');
    }
    return audioEl;
  }

  function unlock() {
    try {
      if (!unlocked) {
        const el = getEl();
        el.muted = true;
        const p = el.play();
        if (p && typeof p.then === 'function') {
          p.then(() => {
            el.pause();
            el.currentTime = 0;
            el.muted = false;
            unlocked = true;
          }).catch(() => { el.muted = false; });
        } else {
          el.pause();
          el.currentTime = 0;
          el.muted = false;
          unlocked = true;
        }
      }
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        if (!sharedCtx) sharedCtx = new AudioCtx();
        if (sharedCtx.state === 'suspended') sharedCtx.resume().catch(() => {});
      }
    } catch (e) {}
  }

  function playFallback() {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      if (!sharedCtx) sharedCtx = new AudioCtx();
      const ctx = sharedCtx;
      if (ctx.state === 'suspended') ctx.resume().catch(() => {});
      const now = ctx.currentTime;
      [
        { t: 0.00, dur: 0.24, freq: 783.99, gain: 0.18 },
        { t: 0.11, dur: 0.30, freq: 1046.50, gain: 0.22 }
      ].forEach((n) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(n.freq, now + n.t);
        gain.gain.setValueAtTime(0.001, now + n.t);
        gain.gain.linearRampToValueAtTime(n.gain, now + n.t + 0.01);
        gain.gain.exponentialRampToValueAtTime(0.001, now + n.t + n.dur);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + n.t);
        osc.stop(now + n.t + n.dur + 0.02);
      });
    } catch (e) {}
  }

  window.playBuiltInNotif = function () {
    try {
      unlocked = true;
      const el = getEl();
      el.muted = false;
      el.volume = 0.9;
      el.currentTime = 0;
      const p = el.play();
      if (p && typeof p.catch === 'function') {
        p.catch(() => playFallback());
      }
    } catch (e) {
      playFallback();
    }
  };

  ['touchstart', 'pointerdown', 'click'].forEach((evt) => {
    document.addEventListener(evt, unlock, { once: true, capture: true, passive: true });
  });
})();
