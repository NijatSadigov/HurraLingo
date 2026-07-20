import { ArrowLeft, ArrowRight } from 'lucide-react'
import { useWizard } from '../wizard/WizardContext'

export default function FooterNav() {
  const { step, back, next, blockedReason } = useWizard()
  const backDisabled = step === 1

  return (
    <div className="flex items-center justify-between border-t border-line bg-white px-11 py-[18px]">
      <button
        onClick={back}
        disabled={backDisabled}
        className={[
          'flex items-center gap-2 rounded-xl border-[1.5px] bg-white px-6 py-[13px] text-[15px] font-bold',
          backDisabled
            ? 'cursor-not-allowed border-line-4 text-disabled'
            : 'cursor-pointer border-line-2 text-body hover:bg-fill',
        ].join(' ')}
      >
        <ArrowLeft size={16} /> Back
      </button>

      <div className="flex items-center gap-4">
        <div className="text-[13px] font-semibold text-faint-2">
          {blockedReason ?? (step === 4 ? 'Ready to generate' : `Step ${step} of 4`)}
        </div>
        {step < 4 && (
          <button
            onClick={next}
            disabled={!!blockedReason}
            className={[
              'flex items-center gap-2 rounded-xl px-[30px] py-[13px] text-[15px] font-extrabold',
              blockedReason
                ? 'cursor-not-allowed bg-[#E5DDD0] text-faint-2'
                : 'cursor-pointer bg-linear-[135deg,var(--color-primary),var(--color-primary-dark)] text-white shadow-[0_8px_18px_rgba(255,72,128,.28)]',
            ].join(' ')}
          >
            Continue <ArrowRight size={16} />
          </button>
        )}
      </div>
    </div>
  )
}
