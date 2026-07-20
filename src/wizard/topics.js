/**
 * Topic library — the taxonomy teachers pick from.
 *
 * Each row ties grade · language · theme · CEFR level · topic together, so a
 * selected topic already carries everything the generator needs to pitch the
 * content at the right level. `filterTopics` and `makeTopic` are the only entry
 * points the screens use; swapping this seed for a real backend means replacing
 * this file, not the UI.
 */

export const GRADES = [
  'Grade 5',
  'Grade 6',
  'Grade 7',
  'Grade 8',
  'Grade 9',
  'Grade 10',
  'Grade 11',
  'Grade 12',
]

export const CEFR_LEVELS = [
  { id: 'A1', blurb: 'Beginner' },
  { id: 'A2', blurb: 'Elementary' },
  { id: 'B1', blurb: 'Intermediate' },
  { id: 'B2', blurb: 'Upper intermediate' },
  { id: 'C1', blurb: 'Advanced' },
  { id: 'C2', blurb: 'Proficient' },
]

export const THEMES = [
  'Daily Life',
  'Travel & Transport',
  'Food & Health',
  'Environment',
  'Science & Technology',
  'Culture & Traditions',
  'Work & Education',
  'Media & Communication',
]

export const THEME_ICONS = {
  'Daily Life': '🏠',
  'Travel & Transport': '✈️',
  'Food & Health': '🥗',
  Environment: '🌍',
  'Science & Technology': '🔬',
  'Culture & Traditions': '🎭',
  'Work & Education': '🎓',
  'Media & Communication': '📡',
}

const t = (language, grade, theme, cefr, topic, canDo) => ({
  id: `${language}-${cefr}-${topic}`.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
  language,
  grade,
  theme,
  cefr,
  topic,
  canDo,
})

export const SEED_TOPICS = [
  // English
  t('English', 'Grade 5', 'Daily Life', 'A1', 'Introducing yourself and your family', 'Can introduce themselves and describe family members in simple phrases.'),
  t('English', 'Grade 5', 'Food & Health', 'A1', 'Food and drinks you like', 'Can name common foods and say what they like and dislike.'),
  t('English', 'Grade 6', 'Daily Life', 'A2', 'Describing your daily routine', 'Can describe a typical day using present tense and time expressions.'),
  t('English', 'Grade 6', 'Travel & Transport', 'A2', 'Getting around town', 'Can ask for and give simple directions and talk about transport.'),
  t('English', 'Grade 7', 'Environment', 'A2', 'Weather and seasons', 'Can describe weather and seasonal activities in short sentences.'),
  t('English', 'Grade 7', 'Science & Technology', 'B1', 'How everyday machines work', 'Can explain simple processes and cause-and-effect in familiar contexts.'),
  t('English', 'Grade 8', 'Environment', 'B1', 'Recycling and waste at school', 'Can discuss habits and suggest improvements with reasons.'),
  t('English', 'Grade 8', 'Media & Communication', 'B1', 'Social media in daily life', 'Can express opinions on familiar topics and compare viewpoints.'),
  t('English', 'Grade 9', 'Work & Education', 'B1', 'Part-time jobs and responsibility', 'Can describe experiences and explain plans and intentions.'),
  t('English', 'Grade 9', 'Culture & Traditions', 'B1', 'Festivals around the world', 'Can describe traditions and make simple cultural comparisons.'),
  t('English', 'Grade 10', 'Environment', 'B2', 'Climate change and personal impact', 'Can build a clear argument, weighing advantages and disadvantages.'),
  t('English', 'Grade 10', 'Media & Communication', 'B2', 'Fake news and fact-checking', 'Can evaluate sources and justify a position with evidence.'),
  t('English', 'Grade 11', 'Science & Technology', 'B2', 'Artificial intelligence in schools', 'Can discuss abstract topics and speculate about consequences.'),
  t('English', 'Grade 11', 'Work & Education', 'B2', 'Choosing a career path', 'Can present detailed plans and respond to counter-arguments.'),
  t('English', 'Grade 12', 'Culture & Traditions', 'C1', 'Identity and cultural belonging', 'Can express nuanced ideas fluently on complex abstract themes.'),
  t('English', 'Grade 12', 'Media & Communication', 'C1', 'Persuasion in advertising', 'Can analyse rhetorical technique and register with precision.'),

  // Spanish
  t('Spanish', 'Grade 5', 'Daily Life', 'A1', 'La familia y la casa', 'Can name family members and rooms of the house.'),
  t('Spanish', 'Grade 5', 'Food & Health', 'A1', 'Comidas y bebidas', 'Can order simple food and drink and state preferences.'),
  t('Spanish', 'Grade 6', 'Daily Life', 'A2', 'La rutina diaria', 'Can describe daily routine using reflexive verbs.'),
  t('Spanish', 'Grade 6', 'Travel & Transport', 'A2', 'En la ciudad: direcciones', 'Can ask for and follow directions around a town.'),
  t('Spanish', 'Grade 7', 'Culture & Traditions', 'A2', 'Fiestas hispanas', 'Can describe festivals and customs in short connected sentences.'),
  t('Spanish', 'Grade 7', 'Science & Technology', 'B1', 'La fricción y el movimiento', 'Can explain a physical process and its everyday effects.'),
  t('Spanish', 'Grade 8', 'Environment', 'B1', 'El reciclaje en el instituto', 'Can discuss environmental habits and propose changes.'),
  t('Spanish', 'Grade 8', 'Food & Health', 'B1', 'La dieta mediterránea', 'Can compare diets and give reasons for healthy choices.'),
  t('Spanish', 'Grade 9', 'Travel & Transport', 'B1', 'Un viaje por España', 'Can narrate a past trip and describe places visited.'),
  t('Spanish', 'Grade 9', 'Work & Education', 'B1', 'El instituto y los estudios', 'Can describe school life and explain future study plans.'),
  t('Spanish', 'Grade 10', 'Environment', 'B2', 'El cambio climático en América Latina', 'Can argue a case using data and regional examples.'),
  t('Spanish', 'Grade 10', 'Media & Communication', 'B2', 'Las redes sociales y la privacidad', 'Can debate risks and benefits with developed reasoning.'),
  t('Spanish', 'Grade 11', 'Culture & Traditions', 'B2', 'El arte y la identidad latinoamericana', 'Can interpret cultural works and defend an interpretation.'),
  t('Spanish', 'Grade 11', 'Science & Technology', 'B2', 'La tecnología en la vida diaria', 'Can speculate about technological change and its effects.'),
  t('Spanish', 'Grade 12', 'Work & Education', 'C1', 'El mundo laboral y el futuro', 'Can discuss complex socio-economic themes with fluency.'),

  // French
  t('French', 'Grade 6', 'Daily Life', 'A1', 'Se présenter et sa famille', 'Can introduce themselves and their family simply.'),
  t('French', 'Grade 7', 'Food & Health', 'A2', 'Au restaurant et la nourriture', 'Can order a meal and describe food preferences.'),
  t('French', 'Grade 8', 'Travel & Transport', 'B1', 'Un voyage à Paris', 'Can recount a journey and describe landmarks.'),
  t('French', 'Grade 9', 'Environment', 'B1', 'Protéger la planète', 'Can express opinions on environmental action with reasons.'),
  t('French', 'Grade 10', 'Culture & Traditions', 'B2', 'La francophonie dans le monde', 'Can compare cultures and develop a structured argument.'),
  t('French', 'Grade 11', 'Media & Communication', 'B2', "Les médias et l'opinion", 'Can analyse media messages and justify a viewpoint.'),

  // German
  t('German', 'Grade 6', 'Daily Life', 'A1', 'Meine Familie und mein Zuhause', 'Can describe family and home in simple sentences.'),
  t('German', 'Grade 7', 'Daily Life', 'A2', 'Mein Schultag', 'Can describe a school day and timetable.'),
  t('German', 'Grade 8', 'Travel & Transport', 'B1', 'Eine Reise durch Deutschland', 'Can describe travel plans and past journeys.'),
  t('German', 'Grade 9', 'Environment', 'B1', 'Umweltschutz im Alltag', 'Can discuss everyday environmental choices with reasons.'),
  t('German', 'Grade 10', 'Science & Technology', 'B2', 'Technik und Zukunft', 'Can discuss technological trends and their implications.'),
  t('German', 'Grade 11', 'Work & Education', 'B2', 'Berufe und Bewerbungen', 'Can write a structured application and discuss careers.'),

  // Arabic
  t('Arabic', 'Grade 7', 'Daily Life', 'A2', 'Family and daily routines', 'Can describe family life and daily activities simply.'),
  t('Arabic', 'Grade 9', 'Culture & Traditions', 'B1', 'Hospitality and customs', 'Can explain customs and social expectations with reasons.'),
  t('Arabic', 'Grade 11', 'Media & Communication', 'B2', 'News media in the Arab world', 'Can compare media perspectives and argue a position.'),

  // Mandarin
  t('Mandarin', 'Grade 7', 'Daily Life', 'A1', 'Greetings and introductions', 'Can greet people and exchange basic personal details.'),
  t('Mandarin', 'Grade 9', 'Food & Health', 'A2', 'Food and ordering in a restaurant', 'Can order food and describe dishes simply.'),
  t('Mandarin', 'Grade 11', 'Culture & Traditions', 'B1', 'Festivals and family traditions', 'Can describe festivals and explain their significance.'),
]

/** Blank filter values mean "no constraint", so an untouched form shows everything. */
export function filterTopics(library, { language, grade, theme, cefr, search } = {}) {
  const q = search?.trim().toLowerCase()
  return library.filter(
    (row) =>
      (!language || row.language === language) &&
      (!grade || row.grade === grade) &&
      (!theme || row.theme === theme) &&
      (!cefr || row.cefr === cefr) &&
      (!q || row.topic.toLowerCase().includes(q) || row.theme.toLowerCase().includes(q)),
  )
}

/** Builds a library row from the custom-topic form. Same shape as the seed rows. */
export const makeTopic = ({ language, grade, theme, cefr, topic }) => ({
  ...t(language, grade, theme, cefr, topic, 'Added by you.'),
  id: `custom-${language}-${cefr}-${topic}`.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
  custom: true,
})

export const CUSTOM_FIELDS = ['grade', 'theme', 'cefr', 'topic']
