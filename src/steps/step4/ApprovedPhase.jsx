import { contentTypeOf } from '../../wizard/constants'
import { useWizard } from '../../wizard/WizardContext'

export default function ApprovedPhase() {
  const { contentType, version, startOver } = useWizard()
  const ct = contentTypeOf(contentType)

  return (
    <div className="ef-pop rounded-[20px] border border-line-lime bg-white px-10 py-14 text-center shadow-[0_12px_30px_rgba(39,19,68,.05)]">
      <div className="mx-auto mb-[22px] flex size-[76px] items-center justify-center rounded-full bg-[#F1F7E2] text-[38px]">
        ✅
      </div>
      <div className="mb-1.5 text-[22px] font-extrabold">Content approved!</div>
      <div className="mb-[26px] text-[14.5px] text-muted-2">
        Your {ct.title.toLowerCase()} (version {version}) is ready to share with your class.
      </div>
      <div className="flex justify-center gap-3">
        <button className="cursor-pointer rounded-xl bg-linear-[135deg,var(--color-primary),var(--color-primary-dark)] px-6 py-[13px] text-[14.5px] font-extrabold text-white">
          Download
        </button>
        <button
          onClick={startOver}
          className="cursor-pointer rounded-xl border-[1.5px] border-line-2 bg-white px-6 py-[13px] text-[14.5px] font-bold text-body hover:bg-fill"
        >
          Create another
        </button>
      </div>
    </div>
  )
}
