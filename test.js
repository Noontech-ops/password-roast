import { detectPatterns, calculateEntropy, estimateCrackTime } from './analyzer.js';

let passed = 0;
let failed = 0;

function assert(condition, label) {
  if (condition) {
    passed++;
  } else {
    failed++;
    console.error(`FAIL: ${label}`);
  }
}

function hasPattern(patterns, type) {
  return patterns.some(p => p.type === type);
}

// Common passwords
assert(hasPattern(detectPatterns('password'), 'commonPassword'), 'detects "password" as common');
assert(hasPattern(detectPatterns('123456'), 'commonPassword'), 'detects "123456" as common');
assert(hasPattern(detectPatterns('qwerty'), 'commonPassword'), 'detects "qwerty" as common');
assert(hasPattern(detectPatterns('letmein'), 'commonPassword'), 'detects "letmein" as common');
assert(hasPattern(detectPatterns('hunter2'), 'commonPassword'), 'detects "hunter2" as common');

// Dictionary words
assert(hasPattern(detectPatterns('sunshine'), 'dictionaryWord'), 'detects "sunshine" as dictionary word');
assert(hasPattern(detectPatterns('dragon'), 'dictionaryWord'), 'detects "dragon" as dictionary word');

// Names
assert(hasPattern(detectPatterns('michael'), 'name'), 'detects "michael" as name');
assert(hasPattern(detectPatterns('jessica'), 'name'), 'detects "jessica" as name');
assert(hasPattern(detectPatterns('ashley'), 'name'), 'detects "ashley" as name');

// Keyboard walks
assert(hasPattern(detectPatterns('qwerty'), 'keyboardWalk'), 'detects "qwerty" as keyboard walk');
assert(hasPattern(detectPatterns('asdfgh'), 'keyboardWalk'), 'detects "asdfgh" as keyboard walk');
assert(hasPattern(detectPatterns('zxcvbn'), 'keyboardWalk'), 'detects "zxcvbn" as keyboard walk');

// Date patterns
assert(hasPattern(detectPatterns('19901225'), 'date'), 'detects YYYYMMDD date');
assert(hasPattern(detectPatterns('12251990'), 'date'), 'detects MMDDYYYY date');
assert(hasPattern(detectPatterns('1995'), 'date'), 'detects birth year');

// L33tspeak
assert(hasPattern(detectPatterns('p@ssw0rd'), 'leetspeak'), 'detects l33tspeak "p@ssw0rd"');
assert(hasPattern(detectPatterns('h3llo'), 'leetspeak'), 'detects l33tspeak "h3llo"');

// Repeated characters
assert(hasPattern(detectPatterns('aaa'), 'repeated'), 'detects repeated chars "aaa"');
assert(hasPattern(detectPatterns('pass111word'), 'repeated'), 'detects repeated chars in middle');

// Sequential characters
assert(hasPattern(detectPatterns('abcdef'), 'sequential'), 'detects ascending sequence "abcdef"');
assert(hasPattern(detectPatterns('987654'), 'sequential'), 'detects descending sequence "987654"');

// Sports teams
assert(hasPattern(detectPatterns('cowboys'), 'sportsTeam'), 'detects "cowboys" as sports team');
assert(hasPattern(detectPatterns('lakers'), 'sportsTeam'), 'detects "lakers" as sports team');

// Pet names
assert(hasPattern(detectPatterns('fluffy'), 'petName'), 'detects "fluffy" as pet name');
assert(hasPattern(detectPatterns('buddy'), 'petName'), 'detects "buddy" as pet name');

// Month/Season
assert(hasPattern(detectPatterns('january'), 'monthSeason'), 'detects "january" as month');
assert(hasPattern(detectPatterns('summer'), 'monthSeason'), 'detects "summer" as season');

// Suffix patterns
assert(hasPattern(detectPatterns('dragon123'), 'suffixPattern'), 'detects suffix pattern "dragon123"');
assert(hasPattern(detectPatterns('michael!'), 'suffixPattern'), 'detects suffix pattern "michael!"');

// Reversed
assert(hasPattern(detectPatterns('drowssap'), 'reversed'), 'detects reversed "password"');

// Phone numbers
assert(hasPattern(detectPatterns('5551234567'), 'phoneNumber'), 'detects phone number');
assert(hasPattern(detectPatterns('555-123-4567'), 'phoneNumber'), 'detects formatted phone number');

// ZIP codes
assert(hasPattern(detectPatterns('90210'), 'zipCode'), 'detects ZIP code');
assert(hasPattern(detectPatterns('10001'), 'zipCode'), 'detects ZIP code');

// Too short
assert(hasPattern(detectPatterns('abc'), 'tooShort'), 'detects too short');
assert(hasPattern(detectPatterns('pass'), 'tooShort'), 'detects too short 4 chars');

// All one case
assert(hasPattern(detectPatterns('longlowercase'), 'allOneCase'), 'detects all lowercase');
assert(hasPattern(detectPatterns('ALLUPPERCASE'), 'allOneCase'), 'detects all uppercase');

// No special chars
assert(hasPattern(detectPatterns('NoSpecial123'), 'noSpecialChars'), 'detects no special chars');

// Good password
assert(hasPattern(detectPatterns('xK#9mP$2qL&7'), 'actuallyGood'), 'recognizes good password');

// Paranoid password
const paranoid = 'aJ$8kL#mP2xQ9rT&5wY7zA!bC3dE6fG0hI4jK';
assert(hasPattern(detectPatterns(paranoid), 'paranoid'), 'recognizes paranoid-length password');

// Entropy tests
const weakEntropy = calculateEntropy('password', detectPatterns('password'));
const strongEntropy = calculateEntropy('xK#9mP$2qL&7', detectPatterns('xK#9mP$2qL&7'));
assert(weakEntropy < strongEntropy, 'weak password has less entropy than strong');
assert(weakEntropy < 20, 'common password has very low effective entropy');
assert(strongEntropy > 50, 'strong password has high entropy');

// Crack time tests
const instantCrack = estimateCrackTime(5);
assert(instantCrack.offlineFastHash.vibe === 'yikes', 'low entropy = instant crack');
const slowCrack = estimateCrackTime(80);
assert(slowCrack.onlineThrottled.vibe === 'fortress' || slowCrack.onlineThrottled.vibe === 'great',
  'high entropy = slow crack for online throttled');

console.log(`\nResults: ${passed} passed, ${failed} failed out of ${passed + failed} tests`);
if (failed > 0) process.exit(1);
