import { COMMON_PASSWORDS, COMMON_WORDS, COMMON_NAMES, KEYBOARD_WALKS,
         SPORTS_TEAMS, MONTHS, SEASONS, PET_NAMES } from './wordlists.js';
import { getRandomRoast, getPsychology, getStrengthLabel } from './roasts.js';

// L33tspeak mapping for de-obfuscation
const LEET_MAP = {
  '@':'a', '4':'a', '3':'e', '1':'i', '!':'i', '0':'o', '$':'s', '5':'s',
  '7':'t', '+':'t', '2':'z', '8':'b', '6':'g', '9':'g'
};

function deleet(str) {
  return str.split('').map(c => LEET_MAP[c] || c).join('');
}

function hasLeetChars(str) {
  return /[@43!0$57+2869]/.test(str);
}

// Detect all patterns in a password
function detectPatterns(password) {
  const patterns = [];
  const lower = password.toLowerCase();
  const deleeted = deleet(lower);

  // 1. Common passwords (exact match)
  if (COMMON_PASSWORDS.has(lower) || COMMON_PASSWORDS.has(deleeted)) {
    patterns.push({
      type: 'commonPassword',
      detail: 'Exact match in common password database',
      severity: 1.0,
      entropyPenalty: 0.9
    });
  }

  // 2. Dictionary words
  const wordMatches = findWordMatches(lower, COMMON_WORDS);
  const deleetWordMatches = hasLeetChars(lower) ? findWordMatches(deleeted, COMMON_WORDS) : [];
  const allWordMatches = [...wordMatches];
  for (const m of deleetWordMatches) {
    if (!allWordMatches.some(w => w.word === m.word)) allWordMatches.push(m);
  }
  if (allWordMatches.length > 0) {
    const longest = allWordMatches.sort((a, b) => b.word.length - a.word.length)[0];
    if (longest.word.length >= 3) {
      patterns.push({
        type: 'dictionaryWord',
        detail: `Contains dictionary word: "${longest.word}"`,
        severity: longest.word.length >= 5 ? 0.7 : 0.4,
        entropyPenalty: 0.4
      });
    }
  }

  // 3. Name detection
  const nameMatches = findWordMatches(lower, COMMON_NAMES);
  const deleetNameMatches = hasLeetChars(lower) ? findWordMatches(deleeted, COMMON_NAMES) : [];
  const allNameMatches = [...nameMatches];
  for (const m of deleetNameMatches) {
    if (!allNameMatches.some(w => w.word === m.word)) allNameMatches.push(m);
  }
  if (allNameMatches.length > 0) {
    const longest = allNameMatches.sort((a, b) => b.word.length - a.word.length)[0];
    if (longest.word.length >= 3) {
      patterns.push({
        type: 'name',
        detail: `Contains name: "${longest.word}"`,
        severity: 0.6,
        entropyPenalty: 0.5
      });
    }
  }

  // 4. Keyboard walks
  for (const walk of KEYBOARD_WALKS) {
    if (lower.includes(walk) || lower.includes(walk.split('').reverse().join(''))) {
      patterns.push({
        type: 'keyboardWalk',
        detail: `Keyboard pattern: "${walk}"`,
        severity: walk.length >= 6 ? 0.8 : 0.5,
        entropyPenalty: 0.6
      });
      break;
    }
  }

  // 5. Date patterns
  const datePatterns = [
    /(?:19|20)\d{2}(?:0[1-9]|1[0-2])(?:0[1-9]|[12]\d|3[01])/,  // YYYYMMDD
    /(?:0[1-9]|1[0-2])(?:0[1-9]|[12]\d|3[01])(?:19|20)\d{2}/,   // MMDDYYYY
    /(?:0[1-9]|[12]\d|3[01])(?:0[1-9]|1[0-2])(?:19|20)\d{2}/,   // DDMMYYYY
    /(?:0[1-9]|1[0-2])[\/-](?:0[1-9]|[12]\d|3[01])/,            // MM/DD or MM-DD
    /(?:19[5-9]\d|20[0-2]\d)/                                     // Birth years
  ];
  for (const dp of datePatterns) {
    if (dp.test(password)) {
      patterns.push({
        type: 'date',
        detail: 'Contains a date or year pattern',
        severity: 0.6,
        entropyPenalty: 0.5
      });
      break;
    }
  }

  // 6. L33tspeak detection
  if (hasLeetChars(lower)) {
    const base = deleeted;
    if (COMMON_PASSWORDS.has(base) || COMMON_WORDS.has(base) || COMMON_NAMES.has(base)) {
      patterns.push({
        type: 'leetspeak',
        detail: `L33tspeak disguise of "${base}"`,
        severity: 0.5,
        entropyPenalty: 0.3
      });
    }
  }

  // 7. Repeated characters
  if (/(.)\1{2,}/.test(password)) {
    const match = password.match(/(.)\1{2,}/);
    patterns.push({
      type: 'repeated',
      detail: `Repeated character: "${match[0]}"`,
      severity: 0.4,
      entropyPenalty: 0.3
    });
  }

  // 8. Sequential characters
  if (hasSequentialChars(password, 3)) {
    patterns.push({
      type: 'sequential',
      detail: 'Contains sequential characters (abc, 123, etc.)',
      severity: 0.5,
      entropyPenalty: 0.3
    });
  }

  // 9. Sports teams
  for (const team of SPORTS_TEAMS) {
    if (lower.includes(team)) {
      patterns.push({
        type: 'sportsTeam',
        detail: `Sports team: "${team}"`,
        severity: 0.5,
        entropyPenalty: 0.4
      });
      break;
    }
  }

  // 10. Pet names
  for (const pet of PET_NAMES) {
    if (lower.includes(pet) && pet.length >= 4) {
      patterns.push({
        type: 'petName',
        detail: `Common pet name: "${pet}"`,
        severity: 0.5,
        entropyPenalty: 0.4
      });
      break;
    }
  }

  // 11. Month/Season
  for (const m of [...MONTHS, ...SEASONS]) {
    if (lower.includes(m) && m.length >= 3) {
      patterns.push({
        type: 'monthSeason',
        detail: `Month/season: "${m}"`,
        severity: 0.3,
        entropyPenalty: 0.2
      });
      break;
    }
  }

  // 12. Suffix patterns (word + 123, word + !, word + year)
  const suffixMatch = password.match(/^(.{3,}?)(\d{1,4}[!@#$%^&*]?|[!@#$%^&*]{1,3})$/);
  if (suffixMatch) {
    const base = suffixMatch[1].toLowerCase();
    const suffix = suffixMatch[2];
    if (COMMON_WORDS.has(base) || COMMON_NAMES.has(base) || COMMON_PASSWORDS.has(base)) {
      patterns.push({
        type: 'suffixPattern',
        detail: `"${base}" + "${suffix}" — classic tack-on pattern`,
        severity: 0.6,
        entropyPenalty: 0.4
      });
    }
  }

  // 13. Reversed common words/passwords
  const reversed = lower.split('').reverse().join('');
  if (COMMON_PASSWORDS.has(reversed) || COMMON_WORDS.has(reversed)) {
    patterns.push({
      type: 'reversed',
      detail: `Reversed: "${reversed}"`,
      severity: 0.5,
      entropyPenalty: 0.4
    });
  }

  // 14. Phone number patterns
  if (/^\d{10,11}$/.test(password) || /^\d{3}[-.]?\d{3}[-.]?\d{4}$/.test(password)) {
    patterns.push({
      type: 'phoneNumber',
      detail: 'Looks like a phone number',
      severity: 0.6,
      entropyPenalty: 0.5
    });
  }

  // 15. ZIP code patterns
  if (/^\d{5}(-\d{4})?$/.test(password)) {
    patterns.push({
      type: 'zipCode',
      detail: 'Looks like a ZIP code',
      severity: 0.7,
      entropyPenalty: 0.6
    });
  }

  // 16. Too short
  if (password.length < 8 && password.length > 0) {
    patterns.push({
      type: 'tooShort',
      detail: `Only ${password.length} characters`,
      severity: password.length < 5 ? 0.9 : 0.6,
      entropyPenalty: 0.4
    });
  }

  // 17. No mixed case
  if (password.length > 0 && (password === lower || password === password.toUpperCase()) && /[a-zA-Z]/.test(password)) {
    patterns.push({
      type: 'allOneCase',
      detail: password === lower ? 'All lowercase' : 'All uppercase',
      severity: 0.2,
      entropyPenalty: 0.1
    });
  }

  // 18. No special characters
  if (password.length > 0 && !/[^a-zA-Z0-9]/.test(password)) {
    patterns.push({
      type: 'noSpecialChars',
      detail: 'No special characters',
      severity: 0.2,
      entropyPenalty: 0.1
    });
  }

  // Positive patterns
  if (password.length > 0 && patterns.filter(p => p.severity >= 0.3).length === 0) {
    if (password.length >= 30) {
      patterns.push({
        type: 'paranoid',
        detail: `${password.length} characters of apparent randomness`,
        severity: 0,
        entropyPenalty: 0
      });
    } else {
      patterns.push({
        type: 'actuallyGood',
        detail: 'No obvious patterns detected',
        severity: 0,
        entropyPenalty: 0
      });
    }
  }

  return patterns;
}

function findWordMatches(str, wordSet) {
  const matches = [];
  for (const word of wordSet) {
    if (word.length >= 3 && str.includes(word)) {
      matches.push({ word, index: str.indexOf(word) });
    }
  }
  return matches;
}

function hasSequentialChars(str, minLen) {
  for (let i = 0; i <= str.length - minLen; i++) {
    let ascending = true, descending = true;
    for (let j = 1; j < minLen; j++) {
      if (str.charCodeAt(i + j) !== str.charCodeAt(i + j - 1) + 1) ascending = false;
      if (str.charCodeAt(i + j) !== str.charCodeAt(i + j - 1) - 1) descending = false;
    }
    if (ascending || descending) return true;
  }
  return false;
}

// Entropy calculation — pattern-aware
function calculateEntropy(password, patterns) {
  if (password.length === 0) return 0;

  let charSpace = 0;
  if (/[a-z]/.test(password)) charSpace += 26;
  if (/[A-Z]/.test(password)) charSpace += 26;
  if (/[0-9]/.test(password)) charSpace += 10;
  if (/[^a-zA-Z0-9]/.test(password)) charSpace += 33;

  let rawEntropy = password.length * Math.log2(Math.max(charSpace, 2));

  // Apply pattern penalties
  let totalPenalty = 0;
  for (const p of patterns) {
    totalPenalty = Math.max(totalPenalty, p.entropyPenalty);
  }
  let effectiveEntropy = rawEntropy * (1 - totalPenalty);

  // Floor: even patterned passwords have some entropy from exact combo
  effectiveEntropy = Math.max(effectiveEntropy, password.length * 0.5);

  return Math.round(effectiveEntropy * 10) / 10;
}

// Crack time estimation
function estimateCrackTime(entropy) {
  const guesses = Math.pow(2, entropy);

  return {
    onlineThrottled: formatTime(guesses / 10),          // 10 guesses/sec
    onlineUnthrottled: formatTime(guesses / 1e4),       // 10K guesses/sec
    offlineSlowHash: formatTime(guesses / 1e10),        // 10B guesses/sec (bcrypt)
    offlineFastHash: formatTime(guesses / 1e14)         // 100T guesses/sec (MD5)
  };
}

function formatTime(seconds) {
  if (seconds < 0.001) return { text: "instantly", vibe: "yikes" };
  if (seconds < 1) return { text: "under a second", vibe: "yikes" };
  if (seconds < 60) return { text: `${Math.round(seconds)} seconds`, vibe: "bad" };
  if (seconds < 3600) return { text: `${Math.round(seconds / 60)} minutes`, vibe: "bad" };
  if (seconds < 86400) return { text: `${Math.round(seconds / 3600)} hours`, vibe: "meh" };
  if (seconds < 86400 * 30) return { text: `${Math.round(seconds / 86400)} days`, vibe: "meh" };
  if (seconds < 86400 * 365) return { text: `${Math.round(seconds / (86400 * 30))} months`, vibe: "okay" };
  if (seconds < 86400 * 365 * 100) return { text: `${Math.round(seconds / (86400 * 365))} years`, vibe: "good" };
  if (seconds < 86400 * 365 * 1e6) return { text: `${Math.round(seconds / (86400 * 365 * 1000))}K years`, vibe: "great" };
  if (seconds < 86400 * 365 * 1e9) return { text: `${Math.round(seconds / (86400 * 365 * 1e6))}M years`, vibe: "great" };
  if (seconds < 86400 * 365 * 1e12) return { text: `${Math.round(seconds / (86400 * 365 * 1e9))}B years`, vibe: "fortress" };
  return { text: "heat death of the universe", vibe: "fortress" };
}

function calculateStrengthScore(password, entropy, patterns) {
  if (password.length === 0) return 0;
  let score = Math.min(entropy / 1.2, 100);
  const hasCritical = patterns.some(p => p.severity >= 0.8);
  const hasBad = patterns.some(p => p.severity >= 0.5);
  if (hasCritical) score = Math.min(score, 15);
  else if (hasBad) score = Math.min(score, 45);
  return Math.round(Math.max(0, Math.min(100, score)));
}

// Main analysis function
function analyzePassword(password) {
  if (!password) return null;

  const patterns = detectPatterns(password);
  const entropy = calculateEntropy(password, patterns);
  const crackTimes = estimateCrackTime(entropy);
  const strengthScore = calculateStrengthScore(password, entropy, patterns);
  const strengthLabel = getStrengthLabel(strengthScore);
  const psychology = getPsychology(patterns);

  const roasts = patterns
    .filter(p => p.severity > 0)
    .map(p => ({
      pattern: p.type,
      detail: p.detail,
      severity: p.severity,
      roast: getRandomRoast(p.type === 'name' ? 'nameDetected' : p.type)
    }))
    .filter(r => r.roast)
    .sort((a, b) => b.severity - a.severity);

  // Add positive roasts
  const positivePatterns = patterns.filter(p => p.severity === 0);
  for (const p of positivePatterns) {
    const roast = getRandomRoast(p.type);
    if (roast) {
      roasts.push({ pattern: p.type, detail: p.detail, severity: 0, roast });
    }
  }

  return {
    password,
    length: password.length,
    patterns,
    entropy,
    crackTimes,
    strengthScore,
    strengthLabel,
    psychology,
    roasts
  };
}

export { analyzePassword, detectPatterns, calculateEntropy, estimateCrackTime };
