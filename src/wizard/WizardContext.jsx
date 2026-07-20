import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { PALETTES, VARIANTS, defaultOptionsFor } from './constants'
import { SEED_TOPICS, makeTopic } from './topics'

const WizardContext = createContext(null)

// The simulated run reaches 100% in ~2.5s: a tick every 130ms adding 3-7.5%.
const TICK_MS = 130
const TICK_MIN = 3
const TICK_RANGE = 4.5

const mkMetric = () => ({
  time: (2.4 + Math.random() * 4).toFixed(1) + 's',
  tokens: (2600 + Math.floor(Math.random() * 3200)).toLocaleString() + ' tok',
})

const initialState = {
  language: 'Spanish',
  contentType: 'game',
  options: defaultOptionsFor('game'),
  topicId: null,
  filters: { grade: '', theme: '', cefr: '', search: '' },
  materials: [],
  notes: '',
  palette: 0,
  version: 1,
  status: 'form',
}

export function WizardProvider({ children }) {
  const [state, setState] = useState(initialState)
  const [library, setLibrary] = useState(SEED_TOPICS)
  const [step, setStep] = useState(1)
  const [progress, setProgress] = useState(0)
  const [model, setModel] = useState('claude')
  const [variants, setVariants] = useState({
    claude: VARIANTS.claude[0].id,
    gemini: VARIANTS.gemini[0].id,
  })
  const [selectedAgent, setSelectedAgent] = useState(null)
  const [metrics, setMetrics] = useState(null)
  const [feedbackOpen, setFeedbackOpen] = useState(false)
  const [feedbackText, setFeedbackText] = useState('')

  const timer = useRef(null)
  const pct = useRef(0)

  useEffect(() => () => clearInterval(timer.current), [])

  const set = useCallback((patch) => setState((s) => ({ ...s, ...patch })), [])

  const selectedTopic = useMemo(
    () => library.find((row) => row.id === state.topicId) ?? null,
    [library, state.topicId],
  )

  /** Switching content type reseeds its options — the old type's fields don't apply. */
  const setContentType = useCallback(
    (id) => setState((s) => ({ ...s, contentType: id, options: defaultOptionsFor(id) })),
    [],
  )

  const setOption = useCallback(
    (id, value) => setState((s) => ({ ...s, options: { ...s.options, [id]: value } })),
    [],
  )

  const setFilter = useCallback(
    (id, value) => setState((s) => ({ ...s, filters: { ...s.filters, [id]: value } })),
    [],
  )

  /** Changing language invalidates a topic picked in the old language. */
  const setLanguage = useCallback(
    (language) =>
      setState((s) => ({
        ...s,
        language,
        topicId: null,
      })),
    [],
  )

  /** Custom topics join the library so they can be reused, then get selected. */
  const addCustomTopic = useCallback(
    (draft) => {
      const row = makeTopic({ ...draft, language: state.language })
      setLibrary((rows) => (rows.some((r) => r.id === row.id) ? rows : [row, ...rows]))
      setState((s) => ({ ...s, topicId: row.id }))
      return row
    },
    [state.language],
  )

  const addMaterials = useCallback((fileList) => {
    const files = Array.from(fileList).map((f) => ({
      id: `${f.name}-${f.size}`,
      name: f.name,
      size: f.size,
    }))
    setState((s) => ({
      ...s,
      materials: [...s.materials, ...files.filter((f) => !s.materials.some((m) => m.id === f.id))],
    }))
  }, [])

  const removeMaterial = useCallback(
    (id) => setState((s) => ({ ...s, materials: s.materials.filter((m) => m.id !== id) })),
    [],
  )

  const goStep = useCallback(
    (n) => {
      setStep(n)
      set({ status: 'form' })
    },
    [set],
  )

  const runGeneration = useCallback(() => {
    clearInterval(timer.current)
    pct.current = 0
    setProgress(0)
    setMetrics({ claude: mkMetric(), gemini: mkMetric() })
    setSelectedAgent(model === 'both' ? null : model)
    set({ status: 'loading' })

    timer.current = setInterval(() => {
      pct.current = Math.min(100, pct.current + Math.random() * TICK_RANGE + TICK_MIN)
      setProgress(pct.current)
      if (pct.current >= 100) {
        clearInterval(timer.current)
        set({ status: 'preview' })
      }
    }, TICK_MS)
  }, [model, set])

  const generate = useCallback(() => {
    set({ version: 1 })
    runGeneration()
  }, [runGeneration, set])

  const regenerate = useCallback(() => {
    setFeedbackOpen(false)
    setFeedbackText('')
    setState((s) => ({ ...s, version: s.version + 1 }))
    runGeneration()
  }, [runGeneration])

  const approve = useCallback(() => {
    if (selectedAgent) set({ status: 'approved' })
  }, [selectedAgent, set])

  const startOver = useCallback(() => {
    clearInterval(timer.current)
    setState(initialState)
    setStep(1)
    setProgress(0)
    setModel('claude')
    setVariants({ claude: VARIANTS.claude[0].id, gemini: VARIANTS.gemini[0].id })
    setSelectedAgent(null)
    setMetrics(null)
    setFeedbackText('')
  }, [])

  const cyclePalette = useCallback(
    () => setState((s) => ({ ...s, palette: (s.palette + 1) % PALETTES.length })),
    [],
  )

  // Step 3 is the only gate: nothing downstream makes sense without a topic.
  const blockedReason = step === 3 && !selectedTopic ? 'Choose a topic to continue' : null

  const value = {
    ...state,
    palette: PALETTES[state.palette],
    paletteIndex: state.palette,
    set,
    step,
    goStep,
    next: () => setStep((n) => Math.min(4, n + 1)),
    back: () => setStep((n) => Math.max(1, n - 1)),
    blockedReason,
    library,
    selectedTopic,
    setLanguage,
    setContentType,
    setOption,
    setFilter,
    addCustomTopic,
    addMaterials,
    removeMaterial,
    cyclePalette,
    progress,
    model,
    setModel,
    variants,
    setVariant: (agentId, variantId) =>
      setVariants((v) => ({ ...v, [agentId]: variantId })),
    selectedAgent,
    setSelectedAgent,
    metrics,
    generate,
    regenerate,
    approve,
    startOver,
    feedbackOpen,
    openFeedback: () => setFeedbackOpen(true),
    closeFeedback: () => setFeedbackOpen(false),
    feedbackText,
    setFeedbackText,
  }

  return <WizardContext.Provider value={value}>{children}</WizardContext.Provider>
}

export const useWizard = () => useContext(WizardContext)
