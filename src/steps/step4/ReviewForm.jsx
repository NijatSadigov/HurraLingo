import { Check, Sparkles } from 'lucide-react'
import {
  AGENT_META,
  MODELS,
  VARIANTS,
  contentTypeOf,
  optionSummary,
  variantOf,
} from '../../wizard/constants'
import { useWizard } from '../../wizard/WizardContext'

function VariantPicker({ agentId }) {
  const { variants, setVariant } = useWizard()
  const a = AGENT_META[agentId]

  return (
    <label className="flex flex-1 items-center gap-2.5 rounded-xl border border-line-3 bg-fill px-3 py-2.5">
      <div
        className="flex size-5 shrink-0 items-center justify-center rounded-md text-[10px] font-extrabold text-white"
        style={{ background: a.accent }}
      >
        {a.badge}
      </div>
      <span className="text-[12.5px] font-bold text-body">{a.name}</span>
      <select
        value={variants[agentId]}
        onChange={(e) => setVariant(agentId, e.target.value)}
        className="ml-auto cursor-pointer rounded-lg border-[1.5px] border-line-2 bg-white px-2.5 py-1.5 text-[12.5px] font-semibold text-ink outline-none focus:border-primary"
      >
        {VARIANTS[agentId].map((v) => (
          <option key={v.id} value={v.id}>
            {v.name} — {v.blurb}
          </option>
        ))}
      </select>
    </label>
  )
}

function Cell({ label, value }) {
  return (
    <div className="rounded-[13px] border border-line-3 bg-fill px-[17px] py-[15px]">
      <div className="mb-[5px] text-[11.5px] font-bold tracking-[.06em] text-faint-2">{label}</div>
      <div className="text-[15px] font-bold text-ink">{value}</div>
    </div>
  )
}

export default function ReviewForm() {
  const w = useWizard()
  const ct = contentTypeOf(w.contentType)

  const topic = w.selectedTopic
  const options = optionSummary(w.contentType, w.options)

  const cells = [
    ['LANGUAGE', w.language],
    ['CONTENT TYPE', ct.title],
    ['GRADE', topic?.grade ?? '—'],
    ['CEFR LEVEL', topic?.cefr ?? '—'],
    ['THEME', topic?.theme ?? '—'],
    ['TOPIC', topic?.topic ?? '—'],
    [
      'REFERENCE DOCS',
      w.materials.length ? `${w.materials.length} attached` : 'None',
    ],
    [
      'AI MODEL',
      w.model === 'both'
        ? `Claude ${variantOf('claude', w.variants.claude).name} vs Gemini ${
            variantOf('gemini', w.variants.gemini).name
          }`
        : `${AGENT_META[w.model].name} ${variantOf(w.model, w.variants[w.model]).name}`,
    ],
  ]

  return (
    <div className="rounded-[20px] border border-line bg-white p-8 shadow-[0_1px_2px_rgba(39,19,68,.04),0_12px_30px_rgba(39,19,68,.05)]">
      <div className="mb-1 text-lg font-extrabold">Review your lesson</div>
      <div className="mb-6 text-sm text-muted-2">
        Everything looks good? Generate the content when you're ready.
      </div>

      <div className="grid grid-cols-2 gap-3.5">
        {cells.map(([label, value]) => (
          <Cell key={label} label={label} value={value} />
        ))}
      </div>

      <div className="mt-5 rounded-[13px] border border-line-3 bg-fill px-[17px] py-[15px]">
        <div className="mb-2.5 text-[11.5px] font-bold tracking-[.06em] text-faint-2">
          {ct.title.toUpperCase()} OPTIONS
        </div>
        <div className="flex flex-wrap gap-2">
          {options.map((o) => (
            <span
              key={o.label}
              className="rounded-lg border border-line-2 bg-white px-2.5 py-1.5 text-[12.5px] font-semibold text-body"
            >
              {o.label}: <strong className="font-extrabold text-ink">{o.value}</strong>
            </span>
          ))}
        </div>
      </div>

      <div className="mt-3.5 flex items-center gap-3.5 rounded-[13px] border border-line-3 bg-fill px-[17px] py-[15px]">
        <div className="text-[11.5px] font-bold tracking-[.06em] text-faint-2">
          PALETTE · {w.palette.name.toUpperCase()}
        </div>
        <div className="flex gap-2">
          {w.palette.colors.map((c) => (
            <div
              key={c}
              className="size-[22px] rounded-[7px]"
              style={{ background: c, boxShadow: '0 0 0 1.5px #fff, 0 2px 5px rgba(0,0,0,.12)' }}
            />
          ))}
        </div>
      </div>

      <div className="mt-[26px] border-t border-line-4 pt-6">
        <div className="mb-1 flex items-center gap-2">
          <div className="text-sm font-bold">AI model</div>
          <div className="rounded-md bg-[#FFF7E0] px-2 py-[3px] text-[10.5px] font-bold tracking-[.04em] text-ink">
            DEV DEMO
          </div>
        </div>
        <div className="mb-[13px] text-[13px] text-faint">
          Pick a model — or run both agents and compare their output.
        </div>
        <div className="grid grid-cols-3 gap-3">
          {MODELS.map((m) => {
            const selected = w.model === m.id
            return (
              <button
                key={m.id}
                onClick={() => w.setModel(m.id)}
                className="relative flex cursor-pointer items-center gap-[11px] rounded-[14px] border-2 p-4 transition-all"
                style={{
                  background: selected ? `${m.accent}12` : '#fff',
                  borderColor: selected ? m.accent : '#EDE7DC',
                }}
              >
                <div
                  className="size-3 shrink-0 rounded-full"
                  style={{ background: m.accent, boxShadow: `0 0 0 4px ${m.accent}22` }}
                />
                <div className="text-left leading-[1.2]">
                  <div className="text-[14.5px] font-bold text-ink">{m.name}</div>
                  <div className="text-[11.5px] font-semibold text-faint">{m.tag}</div>
                </div>
                {selected && (
                  <div
                    className="absolute top-2.5 right-2.5 flex size-5 items-center justify-center rounded-full text-white"
                    style={{ background: m.accent }}
                  >
                    <Check size={12} strokeWidth={3.5} />
                  </div>
                )}
              </button>
            )
          })}
        </div>

        <div className="mt-3 flex gap-3">
          {(w.model === 'both' ? ['claude', 'gemini'] : [w.model]).map((id) => (
            <VariantPicker key={id} agentId={id} />
          ))}
        </div>
      </div>

      <button
        onClick={w.generate}
        className="mt-6 flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-[14px] bg-linear-[135deg,var(--color-primary-light),var(--color-primary)] p-[17px] text-base font-extrabold tracking-[.01em] text-white shadow-[0_10px_24px_rgba(255,72,128,.32)]"
      >
        <Sparkles size={18} />
        {w.model === 'both' ? 'Generate with both agents' : 'Generate Content'}
      </button>
    </div>
  )
}
