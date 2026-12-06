/* ============================================================================
   8-BIT SOUND ENGINE — Synthesizes retro click, coin, and start chimes
   ============================================================================ */

let audioCtx = null;

function getAudioContext() {
  if (!audioCtx) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (AudioCtx) audioCtx = new AudioCtx();
  }
  if (audioCtx && audioCtx.state === "suspended") {
    audioCtx.resume();
  }
  return audioCtx;
}

function playTone(freq, duration, delay = 0, volume = 0.06) {
  const ctx = getAudioContext();
  if (!ctx) return;

  const start = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = "square";
  osc.frequency.setValueAtTime(freq, start);
  gain.gain.setValueAtTime(volume, start);
  gain.gain.exponentialRampToValueAtTime(0.001, start + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(start);
  osc.stop(start + duration);
}

export function playSfx(type, enabled) {
  if (!enabled) return;
  if (type === "click") {
    playTone(520, 0.055, 0, 0.05);
  } else if (type === "coin") {
    playTone(987.77, 0.07, 0, 0.06);
    playTone(1318.51, 0.16, 0.065, 0.06);
  } else if (type === "start") {
    playTone(523.25, 0.07, 0, 0.06);
    playTone(659.25, 0.07, 0.07, 0.06);
    playTone(783.99, 0.07, 0.14, 0.06);
    playTone(1046.5, 0.18, 0.21, 0.07);
  }
}
