import { HEADERS } from '../wizard/constants'
import { useWizard } from '../wizard/WizardContext'

export default function TopBar() {
  const { step } = useWizard()
  const [title, sub] = HEADERS[step]

  return (
    <div className="px-11 pt-[26px]">
      <div className="mb-5 flex items-center justify-between">
        <div>
          <div className="mb-[5px] text-[13px] font-semibold tracking-[.03em] text-primary">
            STEP {step} OF 4
          </div>
          <div className="text-[27px] font-extrabold tracking-[-.025em]">{title}</div>
          <div className="mt-1 text-[14.5px] text-muted">{sub}</div>
        </div>
        <div className="flex items-center gap-[9px] rounded-[11px] border border-line bg-white px-[15px] py-[9px] text-[13px] font-semibold text-muted">
          <div className="size-2 rounded-full bg-dot" />
          Auto-saved
        </div>
      </div>

      <div className="mb-0.5 flex gap-2">
        {[1, 2, 3, 4].map((n) => (
          <div
            key={n}
            className={`h-1.5 flex-1 rounded-full transition-colors duration-300 ${
              n <= step ? 'bg-linear-[90deg,var(--color-primary),var(--color-primary-light)]' : 'bg-[#F0EBE2]'
            }`}
          />
        ))}
      </div>
    </div>
  )
}
