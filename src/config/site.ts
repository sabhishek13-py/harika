/* ============================================================================
 *  EVERYTHING YOU'D EVER WANT TO CHANGE LIVES IN THIS ONE FILE.
 *  Names, colours, every paragraph, hidden notes, the final letter.
 *  Nothing below this file hardcodes content.
 * ==========================================================================*/

export type HiddenNote = {
  /** what's written on the closed object */
  label: string
  /** the tiny nudge under it */
  hint?: string
  /** what's inside */
  body: string
  /** 'envelope' | 'note' | 'star' */
  kind: 'envelope' | 'note' | 'star'
}

export const config = {
  /* ---------------------------------------------------------------- people */
  her: {
    name: 'Harika',
    initial: 'H',
  },
  me: {
    name: 'you', // used nowhere loudly — the letter is unsigned on purpose
  },

  /* ------------------------------------------------------------- the intro */
  intro: {
    lines: [
      'Hey Harika.',
      'I wanted to make you something.',
      'Not because I had to.',
      'Because I wanted you to know something.',
    ],
    scrollCue: 'Scroll.',
  },

  /* --------------------------------------------------------- how it started */
  origin: {
    beats: [
      'Somewhere along the way…',
      'you stopped being just a friend.',
      'You became family.',
    ],
  },

  /* ------------------------------------------------------------- gratitude */
  gratitude: {
    kicker: 'one',
    lines: [
      "I don't think I've ever properly told you this, but I'm genuinely really grateful that you're in my life.",
      "Not just because you're my best friend, but because of the kind of person you've been to me through everything.",
      "I've seen you at your happiest, your lowest, your most chaotic 😭 and somehow through all of it, you're still someone I genuinely care about so deeply.",
      'You never have to be okay all the time around me. You don’t have to pretend or feel guilty for having bad days.',
      'You can just be you.',
    ],
  },

  /* ------------------------------------------------------------- believed */
  believed: {
    orbitWords: ['believed', 'stayed', 'listened', 'laughed', 'supported', 'understood'],
    keptWord: 'believed',
    letter: [
      "You've believed in versions of me that I wasn't even sure existed yet.",
      "And I don't think you realise how much that means.",
      "Sometimes you don't need someone to solve anything.",
      'You just need someone who looks at you and says,',
      '“I still believe in you.”',
      "You've been that person for me more times than you probably know.",
    ],
  },

  /* -------------------------------------------------------------- playful */
  playful: {
    beats: [
      'Also…',
      "You're incredibly annoying.",
      'Like genuinely.',
      'But unfortunately…',
      "you're my favourite annoying person.",
    ],
  },

  /* ------------------------------------------------------------- bad days */
  badDays: {
    fragments: ['bad days', 'late conversations', 'overthinking', 'silence', 'laughing anyway'],
    letter: [
      "Some of my favourite memories aren't even the big moments.",
      'They’re the random conversations.',
      'The stupid jokes.',
      'The times we talked about absolutely nothing.',
      'The moments where one of us had a terrible day and somehow the other person made it a little lighter.',
      "Those little things are probably what I'll remember the most.",
    ],
  },

  /* --------------------------------------------------------------- family */
  family: {
    beats: ['Best friend?', 'Yeah.', "But that doesn't really explain it anymore."],
    word: 'Family.',
    letter: [
      "You've become family to me in a way I never really expected.",
      "And that's probably one of the biggest things I'm grateful for.",
      "Because family isn't about always having everything figured out.",
      "It's about knowing someone is still there when things get messy.",
    ],
  },

  /* ----------------------------------------------------------- the little things */
  keepsakes: {
    title: 'the little things',
    subtitle: 'in no particular order',
    /** Scattered paper notes. Order doesn't matter — the layout scatters them. */
    notes: [
      'this was actually so stupid 😭',
      'one of my favourite days',
      'why were we like this',
      "you'll never let me forget this",
      'core memory',
      'we really survived this',
      'this one means a lot',
      'look at us 😭',
    ],
  },

  /* -------------------------------------------------- hidden little things */
  hiddenNotes: [
    {
      kind: 'envelope',
      label: 'Open this.',
      hint: 'you found something',
      body: "I don't say it enough, but I'm proud of you.",
    },
    {
      kind: 'note',
      label: 'One more thing.',
      hint: 'go on',
      body: "You don't have to become someone else to be worthy of being loved.",
    },
    {
      kind: 'star',
      label: 'Read this when you forget.',
      hint: 'keep this one',
      body: 'You matter to the people who love you more than you realise.',
    },
  ] as HiddenNote[],

  /* ------------------------------------------------------------- the void */
  void: {
    lines: [
      'I hope you know that you never have to earn your place in my life.',
      "You don't have to be funny.",
      "You don't have to be strong.",
      "You don't have to have everything figured out.",
      "You don't have to be okay every day.",
      'You can just exist.',
      "And I'll still be glad you're here.",
    ],
  },

  /* ---------------------------------------------------------------- proud */
  proud: {
    beats: ['For the record…', "I'm proud of you."],
    letter: [
      'Not because everything is perfect.',
      "Not because you've suddenly figured life out.",
      "I'm proud of you because you're trying.",
      "You're learning to open up.",
      "You're learning to let people in.",
      "You're learning that you don't have to carry everything alone.",
      "And I think that's something worth being proud of.",
    ],
  },

  /* --------------------------------------------------------------- future */
  future: {
    opener: "We've got a lot more memories to make.",
    frames: ['???', 'Future memory loading…', '???', 'soon', '???'],
    beats: ["There's still so much life left to live.", "And I'm glad you're going to be part of mine."],
  },

  /* ---------------------------------------------------------- final letter */
  finale: {
    letter: [
      "I don't know where life takes either of us.",
      "I don't know how much we'll change.",
      "I don't know what we'll become.",
      "But I do know that I'm incredibly grateful that our paths crossed.",
      'You’ve made my life a little lighter, a little funnier, and a lot more meaningful.',
      'So thank you.',
      'For staying.',
      'For believing.',
      'For listening.',
      'For being you.',
      'And for becoming family without either of us even realising when it happened.',
    ],
    signoff: 'I love you, idiot. 🫂',
    postscript: 'Always rooting for you.',
  },

  /* ------------------------------------------------------- the last reveal */
  encore: {
    tease: ['Wait…', "There's one more thing."],
    button: 'One last thing →',
    reveal: "We're not done making these yet.",
    closing: 'To be continued…',
    closingSub: "Because this isn't the end of the story.",
  },

  /* --------------------------------------------------------------- colours */
  palette: {
    ink: '#07040c',
    plum: '#1b0d22',
    burgundy: '#3a0f22',
    wine: '#521a33',
    rose: '#d99aae',
    lavender: '#b9a6e6',
    warmWhite: '#f6efe9',
    blue: '#7fa6d8',
    gold: '#e6c48f',
  },
} as const

/** Per-chapter lighting/fog moods the 3D scene lerps between.
 *  `at` is normalised page scroll (0..1). Keep them in ascending order. */
export const moods = [
  { at: 0.0, fog: '#07040c', key: '#6f4a8e', rim: '#2b1740', intensity: 0.5, density: 0.06 },
  { at: 0.1, fog: '#0d0714', key: '#8b5da8', rim: '#3a1c46', intensity: 0.8, density: 0.05 },
  { at: 0.22, fog: '#150a1c', key: '#c98fa8', rim: '#4a1c33', intensity: 1.0, density: 0.045 },
  { at: 0.34, fog: '#0a0610', key: '#e6c48f', rim: '#3a2418', intensity: 1.3, density: 0.035 },
  { at: 0.45, fog: '#12091c', key: '#b9a6e6', rim: '#3d2b63', intensity: 1.5, density: 0.04 },
  { at: 0.55, fog: '#1d0c26', key: '#ff9ec4', rim: '#5c1f45', intensity: 1.7, density: 0.03 },
  { at: 0.64, fog: '#05030a', key: '#5d6f9e', rim: '#141a2e', intensity: 0.6, density: 0.08 },
  { at: 0.74, fog: '#1a0a1e', key: '#e0b48c', rim: '#4d2418', intensity: 1.4, density: 0.04 },
  { at: 0.84, fog: '#07040c', key: '#7fa6d8', rim: '#1c2a44', intensity: 0.9, density: 0.05 },
  { at: 0.93, fog: '#0f0818', key: '#d99aae', rim: '#3a1c2e', intensity: 1.2, density: 0.045 },
  { at: 1.0, fog: '#05030a', key: '#b9a6e6', rim: '#241a3a', intensity: 0.7, density: 0.07 },
] as const
