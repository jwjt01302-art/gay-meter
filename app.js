'use strict';

const THEME_KEY = 'gay-meter-theme';

const nameInput  = document.getElementById('nameInput');
const errorMsg   = document.getElementById('errorMsg');
const calcBtn    = document.getElementById('calcBtn');
const result     = document.getElementById('result');
const resultName = document.getElementById('resultName');
const resultPct  = document.getElementById('resultPct');
const themeBtn   = document.getElementById('themeBtn');

function getPercent() {
  return Math.floor(Math.random() * 41) + 60;
}

function getEmoji(pct) {
  if (pct >= 95) return '🌈🔥🌈';
  if (pct >= 85) return '🏳️‍🌈✨';
  if (pct >= 75) return '💜🌈';
  return '🤔🌈';
}

function calculate() {
  const name = nameInput.value.trim();

  if (!name) {
    errorMsg.textContent = '請先輸入名稱！';
    nameInput.focus();
    return;
  }

  errorMsg.textContent = '';

  const pct = getPercent();
  resultName.textContent = `${name}`;
  resultPct.textContent  = `${pct}%`;
  document.getElementById('resultEmoji').textContent = getEmoji(pct);

  result.classList.remove('show');
  void result.offsetWidth; // force reflow for re-animation
  result.classList.add('show');
}

calcBtn.addEventListener('click', calculate);

nameInput.addEventListener('keydown', e => {
  if (e.key === 'Enter') calculate();
});

// ── Theme ──────────────────────────────────────────
function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  themeBtn.textContent = theme === 'dark' ? '☀️' : '🌙';
}

function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme') || 'light';
  const next = current === 'dark' ? 'light' : 'dark';
  applyTheme(next);
  localStorage.setItem(THEME_KEY, next);
}

themeBtn.addEventListener('click', toggleTheme);

const saved = localStorage.getItem(THEME_KEY)
  || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
applyTheme(saved);

// ── Service Worker ─────────────────────────────────
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js').catch(() => {});
}
