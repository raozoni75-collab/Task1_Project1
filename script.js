// =========================================================
// PULSE — script.js
// Handles: mobile nav toggle, session-length picker,
// countdown timer with SVG ring progress, streak counter
// =========================================================

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Footer year ---------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Mobile nav toggle ---------- */
  const navToggle = document.getElementById('navToggle');
  const primaryNav = document.getElementById('primaryNav');

  if (navToggle && primaryNav) {
    navToggle.addEventListener('click', () => {
      const isOpen = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!isOpen));
      primaryNav.classList.toggle('is-open', !isOpen);
    });

    // Close menu after tapping a link (mobile)
    primaryNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navToggle.setAttribute('aria-expanded', 'false');
        primaryNav.classList.remove('is-open');
      });
    });
  }

  /* ---------- Focus Timer ---------- */
  const lengthButtons = document.querySelectorAll('.length-btn');
  const startPauseBtn = document.getElementById('startPauseBtn');
  const resetBtn = document.getElementById('resetBtn');
  const timeLabel = document.getElementById('timeLabel');
  const timerState = document.getElementById('timerState');
  const ringProgress = document.getElementById('ringProgress');
  const streakNote = document.getElementById('streakNote');

  const RING_CIRCUMFERENCE = 2 * Math.PI * 90; // r=90, matches SVG circle
  if (ringProgress) {
    ringProgress.style.strokeDasharray = String(RING_CIRCUMFERENCE);
  }

  let sessionMinutes = 25;
  let totalSeconds = sessionMinutes * 60;
  let secondsLeft = totalSeconds;
  let intervalId = null;
  let isRunning = false;

  function formatTime(seconds) {
    const m = Math.floor(seconds / 60).toString().padStart(2, '0');
    const s = Math.floor(seconds % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  }

  function updateDisplay() {
    if (timeLabel) timeLabel.textContent = formatTime(secondsLeft);
    if (ringProgress) {
      const progress = 1 - secondsLeft / totalSeconds;
      ringProgress.style.strokeDashoffset = String(RING_CIRCUMFERENCE * (1 - progress));
    }
  }

  function setState(label) {
    if (timerState) timerState.textContent = label;
  }

  function getStreakCount() {
    const today = new Date().toISOString().slice(0, 10);
    const saved = JSON.parse(localStorage.getItem('pulse-streak') || '{}');
    return saved.date === today ? saved.count : 0;
  }

  function incrementStreak() {
    const today = new Date().toISOString().slice(0, 10);
    const current = getStreakCount() + 1;
    localStorage.setItem('pulse-streak', JSON.stringify({ date: today, count: current }));
    renderStreak();
  }

  function renderStreak() {
    const count = getStreakCount();
    if (streakNote) {
      streakNote.textContent = `${count} session${count === 1 ? '' : 's'} logged today`;
    }
  }

  function tick() {
    if (secondsLeft <= 0) {
      clearInterval(intervalId);
      intervalId = null;
      isRunning = false;
      setState('Session complete');
      if (startPauseBtn) startPauseBtn.textContent = 'Start';
      incrementStreak();
      return;
    }
    secondsLeft -= 1;
    updateDisplay();
  }

  function startTimer() {
    isRunning = true;
    setState('Focusing');
    if (startPauseBtn) startPauseBtn.textContent = 'Pause';
    intervalId = setInterval(tick, 1000);
  }

  function pauseTimer() {
    isRunning = false;
    setState('Paused');
    if (startPauseBtn) startPauseBtn.textContent = 'Resume';
    clearInterval(intervalId);
    intervalId = null;
  }

  function resetTimer() {
    isRunning = false;
    clearInterval(intervalId);
    intervalId = null;
    totalSeconds = sessionMinutes * 60;
    secondsLeft = totalSeconds;
    setState('Ready');
    if (startPauseBtn) startPauseBtn.textContent = 'Start';
    updateDisplay();
  }

  if (startPauseBtn) {
    startPauseBtn.addEventListener('click', () => {
      if (isRunning) {
        pauseTimer();
      } else {
        startTimer();
      }
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', resetTimer);
  }

  lengthButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      lengthButtons.forEach(b => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      sessionMinutes = parseInt(btn.dataset.minutes, 10);
      resetTimer();
    });
  });

  // Initial paint
  updateDisplay();
  renderStreak();
});
