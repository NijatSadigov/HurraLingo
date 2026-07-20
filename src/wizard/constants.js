export const STEPS = [
  { n: 1, title: 'Language & Format', sub: 'What to create' },
  { n: 2, title: 'Content Options', sub: 'Tune the format' },
  { n: 3, title: 'Topic & Materials', sub: 'What to teach' },
  { n: 4, title: 'Review & Generate', sub: 'Confirm & build' },
]

export const HEADERS = {
  1: ['Set up your lesson', 'Pick the language you teach and the kind of content you want.'],
  2: ['Content options', 'Fine-tune the format you chose — only what applies is shown.'],
  3: ['Topic & materials', 'Choose a topic from the library, or add your own.'],
  4: ['Review & generate', 'Confirm your choices, then let HurraLingo build it.'],
}

export const LANGUAGES = ['English', 'Spanish', 'French', 'German', 'Arabic', 'Mandarin']

// Accents cycle through the HurraLingo brand set so the cards read as one family.
export const CONTENT_TYPES = [
  { id: 'game', icon: '🎮', title: 'Game', desc: 'Interactive play-based activity', accent: '#FF4880' },
  { id: 'quiz', icon: '📝', title: 'Quiz', desc: 'Question set with scoring', accent: '#1AB9FF' },
  { id: 'narrative', icon: '📖', title: 'Narrative Document', desc: 'Story-driven reading passage', accent: '#FFC000' },
  { id: 'presentation', icon: '🖥️', title: 'Presentation', desc: 'Slide deck for the classroom', accent: '#ABCD52' },
  { id: 'pdf', icon: '📄', title: 'PDF Summary', desc: 'Printable one-page recap', accent: '#271344' },
]

/**
 * Which options each content type exposes. A mascot makes sense for a game and
 * nonsense for a printable summary, so step 2 renders only the fields listed
 * here for the chosen type. `showIf` hides a field until its parent is on.
 *
 * Field types: toggle (yes/no) · choice (segmented) · select (dropdown) · multi (chips)
 */
export const OPTION_SCHEMA = {
  game: [
    {
      id: 'mascot',
      type: 'toggle',
      label: 'Should there be a mascot?',
      helper: 'A friendly character guides students through the game.',
      default: true,
    },
    {
      id: 'mascotCharacter',
      type: 'select',
      label: 'Mascot character',
      helper: 'Who shows up alongside the activity.',
      options: ['Owl', 'Robot', 'Fox', 'Astronaut', 'Dragon'],
      default: 'Owl',
      showIf: { mascot: true },
    },
    {
      id: 'gameStyle',
      type: 'choice',
      label: 'Game style',
      helper: 'How students interact with the activity.',
      options: [
        { value: 'quiz-race', label: 'Quiz race' },
        { value: 'match-pairs', label: 'Match pairs' },
        { value: 'drag-drop', label: 'Drag & drop' },
      ],
      default: 'quiz-race',
    },
    {
      id: 'rounds',
      type: 'choice',
      label: 'Rounds',
      helper: 'How long the game runs.',
      options: [
        { value: 5, label: '5' },
        { value: 10, label: '10' },
        { value: 15, label: '15' },
      ],
      default: 10,
    },
    {
      id: 'endQuiz',
      type: 'toggle',
      label: 'Include end quiz?',
      helper: 'Adds a short knowledge check after the final round.',
      default: true,
    },
  ],

  quiz: [
    {
      id: 'questionCount',
      type: 'choice',
      label: 'Number of questions',
      helper: 'How many items the quiz contains.',
      options: [
        { value: 5, label: '5' },
        { value: 10, label: '10' },
        { value: 20, label: '20' },
      ],
      default: 10,
    },
    {
      id: 'questionTypes',
      type: 'multi',
      label: 'Question types',
      helper: 'Pick one or more — the quiz mixes them.',
      options: [
        { value: 'multiple-choice', label: 'Multiple choice' },
        { value: 'gap-fill', label: 'Gap fill' },
        { value: 'true-false', label: 'True / false' },
      ],
      default: ['multiple-choice', 'gap-fill'],
    },
    {
      id: 'showAnswers',
      type: 'choice',
      label: 'Show answers',
      helper: 'When students see whether they were right.',
      options: [
        { value: 'after-each', label: 'After each question' },
        { value: 'at-end', label: 'At the end' },
      ],
      default: 'at-end',
    },
  ],

  narrative: [
    {
      id: 'length',
      type: 'choice',
      label: 'Length',
      helper: 'Roughly how much text to generate.',
      options: [
        { value: 'short', label: 'Short' },
        { value: 'medium', label: 'Medium' },
        { value: 'long', label: 'Long' },
      ],
      default: 'medium',
    },
    {
      id: 'illustrations',
      type: 'toggle',
      label: 'Include illustrations?',
      helper: 'Adds an image alongside each section.',
      default: true,
    },
    {
      id: 'comprehension',
      type: 'toggle',
      label: 'Comprehension questions?',
      helper: 'Adds reading-check questions after the passage.',
      default: true,
    },
    {
      id: 'pageType',
      type: 'choice',
      label: 'Layout',
      helper: 'How the passage is broken up.',
      options: [
        { value: 'single', label: 'Single page' },
        { value: 'multi', label: 'Multi-page' },
      ],
      default: 'multi',
    },
  ],

  presentation: [
    {
      id: 'slideCount',
      type: 'choice',
      label: 'Number of slides',
      helper: 'Length of the deck.',
      options: [
        { value: 5, label: '5' },
        { value: 10, label: '10' },
        { value: 15, label: '15' },
      ],
      default: 10,
    },
    {
      id: 'speakerNotes',
      type: 'toggle',
      label: 'Speaker notes?',
      helper: 'Adds teaching notes under each slide.',
      default: true,
    },
    {
      id: 'slideImages',
      type: 'toggle',
      label: 'Images on slides?',
      helper: 'Adds a supporting visual per slide.',
      default: true,
    },
  ],

  pdf: [
    {
      id: 'pageType',
      type: 'choice',
      label: 'Layout',
      helper: 'How much the summary is spread out.',
      options: [
        { value: 'single', label: 'Single page' },
        { value: 'multi', label: 'Multi-page' },
      ],
      default: 'single',
    },
    {
      id: 'exercises',
      type: 'toggle',
      label: 'Include exercises?',
      helper: 'Adds practice tasks students can complete on paper.',
      default: true,
    },
    {
      id: 'vocabList',
      type: 'toggle',
      label: 'Include vocabulary list?',
      helper: 'Adds a key-terms box with definitions.',
      default: true,
    },
  ],
}

export const PALETTES = [
  { name: 'HurraLingo', colors: ['#FF4880', '#FFC000', '#1AB9FF'] },
  { name: 'Playful', colors: ['#ABCD52', '#FFC000', '#FF4880'] },
  { name: 'Pastel', colors: ['#FFD3E1', '#FFE9B0', '#CDEDFF'] },
  { name: 'Deep', colors: ['#271344', '#FF4880', '#1AB9FF'] },
  { name: 'Sunset', colors: ['#FF7B00', '#FF4880', '#FFC000'] },
]

export const MODELS = [
  { id: 'claude', name: 'Claude', tag: 'Primary', accent: '#C96442' },
  { id: 'gemini', name: 'Gemini', tag: 'Primary', accent: '#3B7DED' },
  { id: 'both', name: 'Both agents', tag: 'Compare output', accent: '#271344' },
]

export const VARIANTS = {
  claude: [
    { id: 'claude-opus-4-8', name: 'Opus 4.8', blurb: 'Most capable' },
    { id: 'claude-sonnet-5', name: 'Sonnet 5', blurb: 'Balanced' },
    { id: 'claude-haiku-4-5', name: 'Haiku 4.5', blurb: 'Fastest' },
  ],
  gemini: [
    { id: 'gemini-3-pro', name: '3 Pro', blurb: 'Most capable' },
    { id: 'gemini-2-5-pro', name: '2.5 Pro', blurb: 'Balanced' },
    { id: 'gemini-2-5-flash', name: '2.5 Flash', blurb: 'Fastest' },
  ],
}

export const AGENT_META = {
  claude: { name: 'Claude', badge: 'C', accent: '#C96442', tint: '#FBEDE7' },
  gemini: { name: 'Gemini', badge: 'G', accent: '#3B7DED', tint: '#E8F0FE' },
}

export const ACCEPTED_DOCS = '.pdf,.doc,.docx,.txt'

export const variantOf = (agentId, variantId) =>
  VARIANTS[agentId]?.find((v) => v.id === variantId) ?? VARIANTS[agentId]?.[0]

export const contentTypeOf = (id) => CONTENT_TYPES.find((c) => c.id === id) ?? CONTENT_TYPES[0]

export const schemaFor = (contentTypeId) => OPTION_SCHEMA[contentTypeId] ?? []

/** Seeds an options object from the schema defaults for a content type. */
export const defaultOptionsFor = (contentTypeId) =>
  Object.fromEntries(schemaFor(contentTypeId).map((f) => [f.id, f.default]))

/** Drops fields whose `showIf` parent is switched off. */
export const visibleFields = (contentTypeId, options) =>
  schemaFor(contentTypeId).filter((f) =>
    f.showIf ? Object.entries(f.showIf).every(([k, v]) => options[k] === v) : true,
  )

const labelOf = (field, value) =>
  field.options?.find((o) => (o.value ?? o) === value)?.label ?? String(value)

/** Human-readable [{label, value}] pairs for the review screen. */
export const optionSummary = (contentTypeId, options) =>
  visibleFields(contentTypeId, options).map((f) => {
    const raw = options[f.id]
    let value
    if (f.type === 'toggle') value = raw ? 'Yes' : 'No'
    else if (f.type === 'multi')
      value = raw?.length ? raw.map((v) => labelOf(f, v)).join(', ') : 'None'
    else value = labelOf(f, raw)
    return { label: f.label.replace(/\?$/, ''), value }
  })
