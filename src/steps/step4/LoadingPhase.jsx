import { contentTypeOf } from '../../wizard/constants'
import { useWizard } from '../../wizard/WizardContext'

const statusFor = (pct) => {
  if (pct < 30) return 'Analyzing your lesson topic…'
  if (pct < 60) return 'Drafting content structure…'
  if (pct < 85) return 'Generating activities & visuals…'
  return 'Polishing the final layout…'
}

export default function LoadingPhase() {
  const { progress, contentType } = useWizard()
  const pct = Math.round(progress)
  const ct = contentTypeOf(contentType)

  return (
    <div className="rounded-[20px] border border-line bg-white px-10 py-14 text-center shadow-[0_12px_30px_rgba(39,19,68,.05)]">
      <div className="relative mx-auto mb-[26px] size-[72px]">
        <div className="absolute inset-0 rounded-full border-6 border-[#FFE4EC]" />
        <div className="ef-spin absolute inset-0 rounded-full border-6 border-transparent border-t-primary border-r-primary" />
      </div>
      <div className="mb-1.5 text-xl font-extrabold">
        Generating your {ct.title.toLowerCase()}…
      </div>
      <div className="mb-7 text-[14.5px] text-muted-2">{statusFor(pct)}</div>
      <div className="mx-auto max-w-[440px]">
        <div className="h-2.5 overflow-hidden rounded-full bg-fill-4">
          <div
            className="h-full rounded-full bg-linear-[90deg,var(--color-primary),var(--color-primary-light)] transition-[width] duration-[130ms] ease-linear"
            style={{ width: `${pct}%` }}
          />
        </div>
        <div className="mt-2.5 text-[13px] font-bold text-primary">{pct}%</div>
      </div>
    </div>
  )
}
