// Roast templates, psychology profiles, and strength labels
// 100+ roast lines organized by pattern type with severity levels

const ROASTS = {
  commonPassword: [
    "This is literally one of the most common passwords on Earth. You share it with millions of strangers.",
    "Hackers don't even need tools for this one. They just guess it.",
    "This password is in every breach database ever compiled. Congratulations on your ubiquity.",
    "A bot would crack this before you finished typing it.",
    "This is the password equivalent of leaving your front door wide open with a neon 'WELCOME' sign.",
    "Fun fact: this exact password appears in the first 10 lines of every hacker's wordlist.",
    "You might as well tattoo your password on your forehead. It'd be about as secure.",
    "This password was already cracked before you were born."
  ],
  dictionaryWord: [
    "Using a real word? That's like hiding your house key under the doormat — everyone checks there first.",
    "Dictionary attacks exist specifically because of passwords like yours.",
    "One English word. Bold. Stupid, but bold.",
    "There are only ~170,000 words in English. A computer can try all of them in under a second.",
    "Your password is in the dictionary. Literally. Page {page}, if you're curious.",
    "A single dictionary word is to passwords what a screen door is to submarines."
  ],
  nameDetected: [
    "Using someone's name? Let me guess — it's your pet, your kid, or your ex. All equally hackable.",
    "Names are the first thing attackers try after 'password123'. You're making their job easy.",
    "A name-based password tells everyone you value sentiment over security. Sweet. Dangerous, but sweet.",
    "Using a name is like writing your password on a sticky note labeled 'MY PASSWORD'.",
    "Social media makes name-based passwords trivially guessable. Your dog's Instagram isn't a secret.",
    "If someone can find this name on your Facebook profile, they can find your password."
  ],
  keyboardWalk: [
    "Ah, the keyboard walk. The official password of 'I'll change it later' — except you never do.",
    "Your fingers just went for a little stroll across the keyboard. How whimsical. How hackable.",
    "Keyboard patterns are literally the third thing every password cracker tries.",
    "You typed this with one finger sliding across your keyboard, didn't you?",
    "This is the password equivalent of a toddler mashing keys, except less random.",
    "Every keyboard walk pattern is in every wordlist. All of them. Including yours."
  ],
  datePattern: [
    "A date? Birthday, anniversary, or the day you gave up on security?",
    "Dates are findable. Birthdays are on Facebook. Anniversaries are on Instagram. Try again.",
    "Using a date means your password has at most 365 × ~70 possibilities. That's nothing.",
    "A date-based password is basically a gift-wrapped invitation to anyone who knows you.",
    "Fun fact: 'birth year + name' accounts for roughly 10% of all cracked passwords.",
    "This date is probably on your driver's license. The one in your wallet. That you leave on the bar."
  ],
  leetspeak: [
    "Swapping letters for numbers? Welcome to 2004. Hackers have been cracking l33t since before you learned it.",
    "p@$$w0rd is not clever. It's the same password with a fake mustache.",
    "L33tspeak substitutions add approximately zero security. Every cracker handles these automatically.",
    "Replacing 'a' with '@' doesn't make your password secure. It makes it annoying to type AND insecure.",
    "Every password cracker has a l33tspeak module. You didn't outsmart anyone.",
    "The '3' in place of 'e' was innovative in 1998. It's 2026. Hackers adapted."
  ],
  repeated: [
    "Repeating characters? That's not a password, that's a keyboard malfunction.",
    "Adding the same character over and over doesn't add security. It adds tedium.",
    "Your password strategy: quantity over quality. Unfortunately, it doesn't work that way.",
    "Repeated characters contribute almost zero entropy. It's math, not an opinion."
  ],
  sequential: [
    "Sequential characters. The password of someone who thinks '1234' is a PIN and '12345' is a secure PIN.",
    "Sequences are the first thing any brute-forcer eliminates. You just saved them time.",
    "Going up by ones. Truly the pinnacle of password creativity.",
    "123... Let me guess, was 456 too complex?"
  ],
  suffixPattern: [
    "Adding '123' at the end is the password equivalent of locking your car in a bad neighborhood.",
    "Word + number + '!' — the holy trinity of lazy password construction.",
    "That trailing '!' isn't fooling anyone. It's the most common special character suffix.",
    "Appending your birth year to a word is not 'personalizing your security'. It's a pattern.",
    "The suffix pattern: take a weak password, add a number, pretend it's strong. Classic.",
    "Adding '1' at the end? One whole extra guess for the attacker. They're devastated."
  ],
  reversed: [
    "Spelling it backwards? Incredibly, password crackers figured out the reverse() function.",
    "Reversed words add one extra step for a cracker. One. They'll manage.",
    "If your security strategy is 'just spell it backwards', please don't work in IT.",
    "sdrawkcab gnihtemos gnilleps — see how easy that was? So does every hacking tool."
  ],
  phoneNumber: [
    "Is that a phone number? Because it's about as private as one — which is to say, not at all.",
    "Phone numbers are in databases, on business cards, and in every data breach. Great password choice.",
    "10 digits that are probably in a dozen public directories. Bulletproof security.",
    "Your password rings when someone calls it."
  ],
  zipCode: [
    "A ZIP code? So your password is literally public geographic data. Interesting strategy.",
    "There are only ~42,000 ZIP codes in the US. That's not a password, that's a multiple-choice question.",
    "Your password could be found on any envelope you've ever received."
  ],
  sportsTeam: [
    "A sports team? Let me guess, your jersey number is your PIN too.",
    "Fan loyalty is admirable. Using your team as a password is not.",
    "Your team's name is on your hat, your shirt, your bumper sticker, and apparently your password.",
    "Sports team passwords spike every time there's a data breach. Yours is in good company."
  ],
  petName: [
    "Your pet's name? The one you post about daily on social media? That pet?",
    "Pet names are the #1 guessable password category after 'password' itself.",
    "Your fur baby deserves better than being your password. And your accounts deserve better security.",
    "If I can find your pet's name by scrolling your Instagram for 30 seconds, it's not a password."
  ],
  monthSeason: [
    "A month or season? That narrows your password to 16 possibilities. Truly Fort Knox.",
    "Seasonal passwords are almost as predictable as the seasons themselves.",
    "Let me guess — you change it every season too? January1, Spring2, Summer3...?",
    "Month-based passwords are the 'I'll start my diet Monday' of cybersecurity."
  ],
  tooShort: [
    "That's not a password, that's a suggestion. Add some length.",
    "Under 8 characters? A modern GPU cracks every possible combination in minutes.",
    "Short passwords died with dial-up internet. Catch up.",
    "This password is shorter than most WiFi passwords. Think about that."
  ],
  allOneCase: [
    "All lowercase? All uppercase? Either way, you just halved your character space.",
    "No mixed case means your password lives in a smaller universe. Easier to search.",
    "CaSe MiXiNg isn't exciting, but it multiplies your entropy. Worth the shift key.",
    "Your password is monotone. Give it some range."
  ],
  noSpecialChars: [
    "No special characters? You're leaving free entropy on the table.",
    "Letters and numbers only. The plain oatmeal of password construction.",
    "Adding even one special character multiplies the search space. Your password chose not to.",
    "No symbols. Your password reads like a license plate."
  ],
  actuallyGood: [
    "Okay, I'll admit it — this one's not terrible. Don't let it go to your head.",
    "No obvious patterns detected. Either you're security-conscious or you smashed your keyboard. Either works.",
    "This would actually take a while to crack. I'm almost impressed. Almost.",
    "Look at you, using a password that doesn't appear in any breach database. Gold star."
  ],
  paranoid: [
    "40+ random characters? Who hurt you? (But also, respect.)",
    "This password is so long, you definitely have a password manager. Good.",
    "Your password is longer than most tweets. Overkill? Maybe. Secure? Absolutely.",
    "This is the password of someone who reads security blogs for fun. I see you."
  ]
};

const PSYCHOLOGY = {
  nostalgic: {
    name: "The Nostalgic",
    emoji: "📸",
    description: "You use names, dates, and personal milestones as passwords. Your security is built on sentiment — the name of your first pet, your anniversary, your childhood street. Sweet? Yes. Hackable? Extremely. Social media makes your life an open book, and your passwords are the chapters.",
    advice: "Your memories are beautiful. Your passwords shouldn't reference them."
  },
  lazy: {
    name: "The Lazy",
    emoji: "🛋️",
    description: "Keyboard walks, sequences, common words — you treat password creation like a chore to get through as fast as possible. 'qwerty' and '123456' are your spirit animals. You probably use the same password everywhere and think 'I'll fix it later.'",
    advice: "A password manager takes 5 minutes to set up. That's less time than recovering a hacked account."
  },
  overconfident: {
    name: "The Overconfident",
    emoji: "😎",
    description: "Short, simple, and you think it's fine because 'who would hack me?' You underestimate both the value of your accounts and the automation of modern attacks. Bots don't target individuals — they target everyone, all the time.",
    advice: "You're not too unimportant to hack. You're too easy to hack. There's a difference."
  },
  paranoid: {
    name: "The Paranoid",
    emoji: "🔒",
    description: "Maximum entropy, maximum length, probably generated by a password manager. You read breach reports for fun and have strong opinions about bcrypt vs argon2. Your passwords look like a cat walked across an encrypted keyboard.",
    advice: "You're doing great. Maybe touch some grass, but your passwords are solid."
  },
  creative: {
    name: "The Creative",
    emoji: "🎨",
    description: "You put actual thought into your passwords — mixed case, special characters, decent length, no obvious patterns. You're not paranoid, but you're not reckless. You probably use different passwords for important accounts.",
    advice: "Good instincts. A password manager would make it effortless."
  }
};

const STRENGTH_LABELS = [
  { max: 10, label: "Marshmallow", color: "#ff4444", bg: "rgba(255,68,68,0.15)", icon: "🫠" },
  { max: 25, label: "Wet Cardboard", color: "#ff6b35", bg: "rgba(255,107,53,0.15)", icon: "📦" },
  { max: 40, label: "Paper Bag", color: "#ff9500", bg: "rgba(255,149,0,0.15)", icon: "🛍️" },
  { max: 55, label: "Wooden Door", color: "#ffcc00", bg: "rgba(255,204,0,0.15)", icon: "🚪" },
  { max: 70, label: "Deadbolt", color: "#a8c256", bg: "rgba(168,194,86,0.15)", icon: "🔐" },
  { max: 85, label: "Steel Vault", color: "#4ecdc4", bg: "rgba(78,205,196,0.15)", icon: "🏦" },
  { max: 100, label: "Fort Knox", color: "#44b3ff", bg: "rgba(68,179,255,0.15)", icon: "🏰" }
];

function getStrengthLabel(score) {
  for (const level of STRENGTH_LABELS) {
    if (score <= level.max) return level;
  }
  return STRENGTH_LABELS[STRENGTH_LABELS.length - 1];
}

function getRandomRoast(category) {
  const pool = ROASTS[category];
  if (!pool || pool.length === 0) return null;
  return pool[Math.floor(Math.random() * pool.length)];
}

function getPsychology(patterns) {
  const hasName = patterns.some(p => p.type === 'name' || p.type === 'petName');
  const hasDate = patterns.some(p => p.type === 'date');
  const hasKeyboard = patterns.some(p => p.type === 'keyboardWalk');
  const hasSequence = patterns.some(p => p.type === 'sequential' || p.type === 'repeated');
  const hasCommon = patterns.some(p => p.type === 'commonPassword');
  const isShort = patterns.some(p => p.type === 'tooShort');
  const isGood = patterns.some(p => p.type === 'actuallyGood');
  const isParanoid = patterns.some(p => p.type === 'paranoid');

  if (isParanoid) return PSYCHOLOGY.paranoid;
  if (isGood) return PSYCHOLOGY.creative;
  if (hasName || hasDate) return PSYCHOLOGY.nostalgic;
  if (hasKeyboard || hasSequence || hasCommon) return PSYCHOLOGY.lazy;
  if (isShort) return PSYCHOLOGY.overconfident;
  return PSYCHOLOGY.creative;
}

export { ROASTS, PSYCHOLOGY, STRENGTH_LABELS, getStrengthLabel, getRandomRoast, getPsychology };
