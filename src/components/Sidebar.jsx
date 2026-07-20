import { Check, Sparkles } from 'lucide-react'
import { STEPS } from '../wizard/constants'
import { useWizard } from '../wizard/WizardContext'

function StepButton({ s }) {
  const { step, goStep } = useWizard()
  const active = s.n === step
  const done = s.n < step

  return (
    <button
      onClick={() => goStep(s.n)}
      disabled={s.n > step}
      className={[
        'flex w-full items-center gap-[13px] rounded-[13px] p-3 text-left transition-colors',
        active ? 'bg-primary-tint-2' : 'bg-transparent',
        s.n > step ? 'cursor-not-allowed opacity-55' : 'cursor-pointer hover:bg-fill-3',
      ].join(' ')}
    >
      <div
        className={[
          'flex size-[30px] shrink-0 items-center justify-center rounded-[9px] text-sm font-extrabold',
          done && 'bg-primary text-white',
          active && 'bg-primary text-white shadow-[0_4px_10px_rgba(255,72,128,.35)]',
          !done && !active && 'bg-line-4 text-faint-2',
        ]
          .filter(Boolean)
          .join(' ')}
      >
        {done ? <Check size={16} strokeWidth={3} /> : s.n}
      </div>
      <div className="leading-[1.25]">
        <div className={`text-[14.5px] font-bold ${active ? 'text-primary-deep' : 'text-ink'}`}>
          {s.title}
        </div>
        <div className="text-xs font-medium text-faint-2">{s.sub}</div>
      </div>
    </button>
  )
}

export default function Sidebar() {
  return (
    <aside className="flex w-72 shrink-0 flex-col gap-[34px] border-r border-line bg-white px-[22px] py-7">
      <div className="flex items-center gap-[11px] px-1.5">
        <div className="flex size-[38px] items-center justify-center rounded-[11px] bg-linear-[135deg,var(--color-primary),var(--color-primary-dark)] shadow-[0_6px_16px_rgba(255,72,128,.32)]">
          <div className="size-[15px] rotate-45 rounded-[4px] bg-white" />
        </div>
        <div>
          <div className="font-display text-lg font-bold tracking-[-.01em]">HurraLingo</div>
          <div className="text-[11px] font-semibold tracking-[.04em] text-faint">
            CONTENT STUDIO
          </div>
        </div>
      </div>

      <div>
        <div className="px-1.5 pb-3.5 text-[11px] font-bold tracking-[.09em] text-faint-2">
          CREATE LESSON CONTENT
        </div>
        <div className="flex flex-col gap-1">
          {STEPS.map((s) => (
            <StepButton key={s.n} s={s} />
          ))}
        </div>
      </div>

      <div className="mt-auto rounded-[14px] border border-line-accent bg-accent-tint p-4">
        <div className="mb-1 flex items-center gap-1.5 text-[13px] font-bold text-ink">
          <Sparkles size={14} /> Pro tip
        </div>
        <div className="text-[12.5px] leading-normal text-body">
          Upload a PDF in Step 3 and the AI will build the content around your own material.
        </div>
      </div>

      <div className="flex items-center gap-2.5 px-1.5">
        <div className="flex size-[34px] items-center justify-center rounded-full bg-[#FFF7E0] text-sm font-bold text-primary">
          MR
        </div>
        <div className="leading-[1.2]">
          <div className="text-[13px] font-bold">Ms. Rivera</div>
          <div className="text-[11.5px] text-faint-2">Language Dept.</div>
        </div>
      </div>
    </aside>
  )
}
