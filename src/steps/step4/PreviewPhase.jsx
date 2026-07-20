import { Check, Clock, Ticket } from 'lucide-react'
import { AGENT_META, contentTypeOf, variantOf } from '../../wizard/constants'
import { useWizard } from '../../wizard/WizardContext'

function Metric({ icon, label, value }) {
  return (
    <div className="flex-1 px-4 py-3">
      <div className="mb-[3px] flex items-center gap-1.5 text-[10.5px] font-bold tracking-[.06em] text-faint-2">
        {icon} {label}
      </div>
      <div className="text-[15px] font-extrabold text-ink">{value}</div>
    </div>
  )
}

function OutputFrame({ agentId, compare }) {
  const { selectedAgent, setSelectedAgent, metrics, contentType, version, variants } = useWizard()
  const a = AGENT_META[agentId]
  const ct = contentTypeOf(contentType)
  const variant = variantOf(agentId, variants[agentId])
  const m = metrics?.[agentId] ?? { time: '—', tokens: '—' }
  const isSelected = selectedAgent === agentId

  return (
    <div
      className="overflow-hidden rounded-[18px] border-2 bg-white transition-all"
      style={{
        borderColor: compare && isSelected ? a.accent : '#E7EDEE',
        boxShadow:
          compare && isSelected ? `0 12px 28px ${a.accent}26` : '0 6px 18px rgba(20,40,43,.05)',
      }}
    >
      <div className="flex items-center justify-between border-b border-line-4 bg-fill-2 px-[18px] py-3.5">
        <div className="flex items-center gap-[9px]">
          <div
            className="flex size-6 items-center justify-center rounded-[7px] text-[13px] font-extrabold text-white"
            style={{ background: a.accent }}
          >
            {a.badge}
          </div>
          <div className="text-[13.5px] font-extrabold text-ink">
            {a.name} {variant.name}
          </div>
          <div className="rounded-md bg-fill-3 px-2 py-[3px] text-[11px] font-bold text-muted">
            Version {version}
          </div>
        </div>
        {compare && isSelected && (
          <div
            className="rounded-[7px] px-[9px] py-[5px] text-[11px] font-extrabold"
            style={{ color: a.accent, background: a.tint }}
          >
            ✓ Selected
          </div>
        )}
      </div>

      {/* Stand-in for the generated-content iframe. */}
      <div
        className="flex flex-col items-center justify-center gap-3 border-2 border-dashed border-[#D7E1E1] bg-[repeating-linear-gradient(45deg,#F4F8F8,#F4F8F8_12px,#EEF4F4_12px,#EEF4F4_24px)]"
        style={{ height: compare ? 260 : 500 }}
      >
        <div className="flex size-[52px] items-center justify-center rounded-[13px] border border-line-2 bg-white text-[25px] shadow-[0_6px_16px_rgba(20,40,43,.06)]">
          {ct.icon}
        </div>
        <div className="rounded-lg border border-line bg-white px-3 py-1.5 text-[13px] font-semibold text-muted-2">
          {ct.icon} Your {ct.title.toLowerCase()} preview would appear here
        </div>
        <div className="rounded-lg bg-white/70 px-3 py-1 font-mono text-xs text-faint">
          {variant.id} · {ct.title} · v{version}
        </div>
      </div>

      <div className="flex border-t border-line-4">
        <div className="flex flex-1 border-r border-line-4">
          <Metric icon={<Clock size={12} />} label="PROCESS TIME" value={m.time} />
        </div>
        <div className="flex flex-1">
          <Metric icon={<Ticket size={12} />} label="TOKENS USED" value={m.tokens} />
        </div>
      </div>

      {compare && (
        <div className="border-t border-line-4 px-4 py-3">
          <button
            onClick={() => setSelectedAgent(agentId)}
            className="w-full cursor-pointer rounded-[11px] p-[11px] text-sm font-extrabold transition-colors"
            style={{
              border: isSelected ? 'none' : `1.5px solid ${a.accent}`,
              background: isSelected ? a.accent : '#fff',
              color: isSelected ? '#fff' : a.accent,
            }}
          >
            {isSelected ? '✓ Using this output' : 'Use this output'}
          </button>
        </div>
      )}
    </div>
  )
}

export default function PreviewPhase() {
  const { model, selectedAgent, approve, openFeedback } = useWizard()
  const compare = model === 'both'
  const agentIds = compare ? ['claude', 'gemini'] : [model]
  const canApprove = !!selectedAgent

  return (
    <div className="ef-pop">
      {compare && (
        <div className="mb-3.5 flex items-center gap-[9px]">
          <div className="text-[15px] font-extrabold">Compare agent output</div>
          <div className="text-[12.5px] font-semibold text-faint">
            — pick the one to keep, then approve
          </div>
        </div>
      )}

      <div className={compare ? 'grid grid-cols-2 gap-4' : 'block'}>
        {agentIds.map((id) => (
          <OutputFrame key={id} agentId={id} compare={compare} />
        ))}
      </div>

      <div className="mt-5 flex gap-3.5">
        <button
          onClick={approve}
          disabled={!canApprove}
          className={[
            'flex flex-1 items-center justify-center gap-2 rounded-[14px] p-4 text-[15.5px] font-extrabold',
            canApprove
              ? 'cursor-pointer bg-linear-[135deg,var(--color-green-light),var(--color-green)] text-white shadow-[0_8px_20px_rgba(24,169,111,.3)]'
              : 'cursor-not-allowed bg-[#DCE6E6] text-faint-2',
          ].join(' ')}
        >
          <Check size={18} strokeWidth={3} />
          Looks great! Approve
          {compare && selectedAgent ? ` ${AGENT_META[selectedAgent].name}` : ''}
        </button>
        <button
          onClick={openFeedback}
          className="flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-[14px] border-[1.5px] border-coral-border bg-white p-4 text-[15.5px] font-extrabold text-coral-text hover:bg-[#FFF7F6]"
        >
          ❌ Not quite right
        </button>
      </div>
    </div>
  )
}
