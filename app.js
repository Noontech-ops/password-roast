import { analyzePassword } from './analyzer.js';

const $ = s => document.querySelector(s);
const passwordInput = $('#password-input');
const toggleBtn = $('#toggle-visibility');
const charCount = $('#char-count');
const resultsEl = $('#results');

let debounceTimer = null;

// Toggle password visibility
toggleBtn.addEventListener('click', () => {
  const isPassword = passwordInput.type === 'password';
  passwordInput.type = isPassword ? 'text' : 'password';
  toggleBtn.textContent = isPassword ? '🙈' : '👁️';
  toggleBtn.setAttribute('aria-label', isPassword ? 'Hide password' : 'Show password');
});

// Analyze on input with debounce
passwordInput.addEventListener('input', () => {
  const len = passwordInput.value.length;
  charCount.textContent = len > 0 ? `${len} character${len !== 1 ? 's' : ''}` : '';

  clearTimeout(debounceTimer);
  debounceTimer = setTimeout(() => {
    const result = analyzePassword(passwordInput.value);
    if (result) {
      renderResults(result);
    } else {
      resultsEl.classList.remove('visible');
    }
  }, 200);
});

// Example buttons
document.querySelectorAll('.example-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    passwordInput.value = btn.dataset.password;
    passwordInput.type = 'text';
    toggleBtn.textContent = '🙈';
    passwordInput.dispatchEvent(new Event('input'));
    passwordInput.focus();
  });
});

function renderResults(result) {
  resultsEl.innerHTML = '';

  // Strength meter
  const meterEl = document.createElement('div');
  meterEl.className = 'strength-meter';
  meterEl.innerHTML = `
    <div class="meter-label">Roast-O-Meter</div>
    <div class="meter-display">
      <span class="meter-icon">${result.strengthLabel.icon}</span>
      <span class="meter-name" style="color:${result.strengthLabel.color}">${result.strengthLabel.label}</span>
    </div>
    <div class="meter-bar-container">
      <div class="meter-bar" style="background:${result.strengthLabel.color}"></div>
    </div>
    <div class="meter-score">${result.strengthScore}/100</div>
  `;
  resultsEl.appendChild(meterEl);

  // Animate the bar
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      meterEl.querySelector('.meter-bar').style.width = `${result.strengthScore}%`;
    });
  });

  // Stats row
  const statsEl = document.createElement('div');
  statsEl.className = 'stats-row';
  statsEl.innerHTML = `
    <div class="stat-card">
      <div class="stat-value">${result.length}</div>
      <div class="stat-label">Characters</div>
    </div>
    <div class="stat-card">
      <div class="stat-value">${result.entropy}</div>
      <div class="stat-label">Bits of Entropy</div>
    </div>
    <div class="stat-card">
      <div class="stat-value">${result.roasts.filter(r => r.severity > 0).length}</div>
      <div class="stat-label">Patterns Found</div>
    </div>
  `;
  resultsEl.appendChild(statsEl);

  // Crack times
  const crackEl = document.createElement('div');
  crackEl.className = 'crack-times';
  crackEl.innerHTML = `
    <h3>Time to Crack</h3>
    <div class="crack-grid">
      <div class="crack-item">
        <span class="crack-scenario">Online (throttled)</span>
        <span class="crack-time ${result.crackTimes.onlineThrottled.vibe}">${result.crackTimes.onlineThrottled.text}</span>
      </div>
      <div class="crack-item">
        <span class="crack-scenario">Online (unthrottled)</span>
        <span class="crack-time ${result.crackTimes.onlineUnthrottled.vibe}">${result.crackTimes.onlineUnthrottled.text}</span>
      </div>
      <div class="crack-item">
        <span class="crack-scenario">Offline (bcrypt)</span>
        <span class="crack-time ${result.crackTimes.offlineSlowHash.vibe}">${result.crackTimes.offlineSlowHash.text}</span>
      </div>
      <div class="crack-item">
        <span class="crack-scenario">Offline (MD5)</span>
        <span class="crack-time ${result.crackTimes.offlineFastHash.vibe}">${result.crackTimes.offlineFastHash.text}</span>
      </div>
    </div>
  `;
  resultsEl.appendChild(crackEl);

  // Roast cards
  if (result.roasts.length > 0) {
    const roastsEl = document.createElement('div');
    roastsEl.className = 'roasts-section';
    roastsEl.innerHTML = '<h3>The Roast</h3>';

    result.roasts.forEach((r, i) => {
      const card = document.createElement('div');
      card.className = `roast-card ${r.severity === 0 ? 'positive' : ''}`;
      card.style.animationDelay = `${i * 0.08}s`;
      card.innerHTML = `
        <div class="roast-text">${escapeHtml(r.roast)}</div>
        <div class="roast-detail">${escapeHtml(r.detail)}</div>
      `;
      roastsEl.appendChild(card);
    });

    resultsEl.appendChild(roastsEl);
  }

  // Psychology profile
  if (result.psychology) {
    const psychEl = document.createElement('div');
    psychEl.className = 'psychology';
    psychEl.innerHTML = `
      <h3>Your Password Psychology</h3>
      <div class="psych-header">
        <span class="psych-emoji">${result.psychology.emoji}</span>
        <span class="psych-name">${escapeHtml(result.psychology.name)}</span>
      </div>
      <div class="psych-description">${escapeHtml(result.psychology.description)}</div>
      <div class="psych-advice">${escapeHtml(result.psychology.advice)}</div>
    `;
    resultsEl.appendChild(psychEl);
  }

  resultsEl.classList.add('visible');
}

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

// Focus input on load
passwordInput.focus();
