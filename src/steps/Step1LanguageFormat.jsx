import { Check } from 'lucide-react'
import { CONTENT_TYPES, LANGUAGES } from '../wizard/constants'
import { useWizard } from '../wizard/WizardContext'

export default function Step1LanguageFormat() {
  const { language, setLanguage, contentType, setContentType } = useWizard()

  return (
    <div className="ef-fade flex max-w-[1000px] flex-col gap-6">
      <div className="rounded-[20px] border border-line bg-white p-8 shadow-[0_1px_2px_rgba(39,19,68,.04),0_12px_30px_rgba(39,19,68,.05)]">
        <label htmlFor="language" className="mb-[9px] block text-[15px] font-bold">
          Which language teacher are you?
        </label>
        <div className="mb-3 text-[13px] text-faint">
          Topics and vocabulary are drawn from this language's library.
        </div>
        <select
          id="language"
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
          className="w-full max-w-[420px] cursor-pointer rounded-[13px] border-[1.5px] border-line-2 bg-white px-4 py-3.5 text-[15px] font-semibold text-ink outline-none focus:border-primary"
        >
          {LANGUAGES.map((l) => (
            <option key={l}>{l}</option>
          ))}
        </select>
      </div>

      <div>
        <div className="mb-1 text-[15px] font-bold">What kind of content do you want?</div>
        <div className="mb-[18px] text-[13px] text-faint">
          The next step adapts to whichever format you pick.
        </div>
        <div className="grid grid-cols-3 gap-[18px]">
          {CONTENT_TYPES.map((c) => {
            const selected = c.id === contentType
            return (
              <button
                key={c.id}
                onClick={() => setContentType(c.id)}
                className={[
                  'relative flex cursor-pointer flex-col gap-2 rounded-[18px] border-2 bg-white p-6 text-left transition-all',
                  selected
                    ? 'border-primary shadow-[0_12px_28px_rgba(255,72,128,.18)]'
                    : 'border-[#EDE7DC] shadow-[0_1px_2px_rgba(39,19,68,.04)] hover:border-line-2',
                ].join(' ')}
              >
                <div
                  className="flex size-[52px] items-center justify-center rounded-[14px] text-[26px]"
                  style={{ background: `${c.accent}1A` }}
                >
                  {c.icon}
                </div>
                <div className="mt-0.5 text-[17px] font-bold">{c.title}</div>
                <div className="text-[13px] leading-[1.45] text-muted-2">{c.desc}</div>
                {selected && (
                  <div className="absolute top-4 right-4 flex size-[26px] items-center justify-center rounded-full bg-primary text-white">
                    <Check size={15} strokeWidth={3.5} />
                  </div>
                )}
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
