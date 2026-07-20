import { RefreshCw, X } from 'lucide-react'
import { useWizard } from '../wizard/WizardContext'

export default function FeedbackModal() {
  const { feedbackOpen, closeFeedback, feedbackText, setFeedbackText, regenerate, version } =
    useWizard()

  if (!feedbackOpen) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[rgba(39,19,68,.5)] p-6 backdrop-blur-[3px] [animation:ef-fade_.2s_ease]"
      onClick={closeFeedback}
    >
      <div
        className="w-full max-w-[480px] rounded-[22px] bg-white p-[30px] shadow-[0_30px_70px_rgba(0,0,0,.28)] [animation:ef-pop_.25s_ease]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-2 flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex size-11 items-center justify-center rounded-xl bg-[#FFF0F5] text-[22px]">
              💬
            </div>
            <div className="text-[19px] font-extrabold">Request changes</div>
          </div>
          <button
            onClick={closeFeedback}
            className="flex size-[34px] cursor-pointer items-center justify-center rounded-[9px] bg-fill-3 text-muted"
          >
            <X size={17} />
          </button>
        </div>
        <div className="mb-[18px] text-sm text-muted-2">
          Tell the AI what to fix and we'll regenerate the content as version {version + 1}.
        </div>
        <label htmlFor="feedback" className="mb-[9px] block text-sm font-bold">
          What should be changed?
        </label>
        <textarea
          id="feedback"
          autoFocus
          value={feedbackText}
          onChange={(e) => setFeedbackText(e.target.value)}
          placeholder="e.g. Make the vocabulary simpler and add more visuals for the mascot…"
          className="min-h-[120px] w-full resize-y rounded-[13px] border-[1.5px] border-line-2 px-3.5 py-3.5 text-[15px] leading-normal text-ink outline-none placeholder:text-[#A9A9B6] focus:border-primary"
        />
        <div className="mt-[22px] flex gap-3">
          <button
            onClick={closeFeedback}
            className="shrink-0 cursor-pointer rounded-xl border-[1.5px] border-line-2 bg-white px-[22px] py-3.5 text-[15px] font-bold text-body hover:bg-fill"
          >
            Cancel
          </button>
          <button
            onClick={regenerate}
            className="flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl bg-linear-[135deg,var(--color-primary-light),var(--color-primary)] p-3.5 text-[15px] font-extrabold text-white shadow-[0_8px_20px_rgba(255,72,128,.3)]"
          >
            <RefreshCw size={16} /> Regenerate
          </button>
        </div>
      </div>
    </div>
  )
}
