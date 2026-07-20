import { Fragment } from 'react'
import OptionField from '../components/OptionField'
import { contentTypeOf, visibleFields } from '../wizard/constants'
import { useWizard } from '../wizard/WizardContext'

export default function Step2ContentOptions() {
  const { contentType, options, setOption } = useWizard()
  const ct = contentTypeOf(contentType)
  const fields = visibleFields(contentType, options)

  return (
    <div className="ef-fade max-w-[760px]">
      <div className="mb-[18px] flex items-center gap-3 rounded-[14px] border border-line-primary bg-primary-tint px-[18px] py-3.5">
        <div
          className="flex size-10 items-center justify-center rounded-xl text-xl"
          style={{ background: `${ct.accent}1A` }}
        >
          {ct.icon}
        </div>
        <div>
          <div className="text-[14.5px] font-bold">Options for your {ct.title.toLowerCase()}</div>
          <div className="text-[12.5px] text-muted-2">
            Only the settings that apply to this format are shown.
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-7 rounded-[20px] border border-line bg-white p-8 shadow-[0_1px_2px_rgba(39,19,68,.04),0_12px_30px_rgba(39,19,68,.05)]">
        {fields.map((f, i) => (
          <Fragment key={f.id}>
            {i > 0 && <div className="h-px bg-line-4" />}
            <OptionField
              field={f}
              value={options[f.id]}
              onChange={(v) => setOption(f.id, v)}
            />
          </Fragment>
        ))}
      </div>
    </div>
  )
}
