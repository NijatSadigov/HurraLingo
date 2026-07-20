import PillToggle from './PillToggle'

const YES_NO = [
  { value: true, label: 'Yes' },
  { value: false, label: 'No' },
]

/**
 * Renders one field from OPTION_SCHEMA. The schema drives which control appears,
 * so adding an option to a content type never means touching a screen.
 */
export default function OptionField({ field, value, onChange }) {
  const stacked = field.type === 'multi' || field.type === 'select'

  return (
    <div
      className={
        stacked ? 'flex flex-col gap-3' : 'flex items-center justify-between gap-5'
      }
    >
      <div>
        <div className="text-[15px] font-bold">{field.label}</div>
        {field.helper && <div className="mt-[3px] text-[13px] text-faint">{field.helper}</div>}
      </div>

      {field.type === 'toggle' && (
        <PillToggle options={YES_NO} value={value} onChange={onChange} />
      )}

      {field.type === 'choice' && (
        <PillToggle options={field.options} value={value} onChange={onChange} />
      )}

      {field.type === 'select' && (
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full cursor-pointer rounded-[13px] border-[1.5px] border-line-2 bg-white px-4 py-3.5 text-[15px] font-semibold text-ink outline-none focus:border-primary"
        >
          {field.options.map((o) => (
            <option key={o.value ?? o} value={o.value ?? o}>
              {o.label ?? o}
            </option>
          ))}
        </select>
      )}

      {field.type === 'multi' && (
        <div className="flex flex-wrap gap-2.5">
          {field.options.map((o) => {
            const on = value?.includes(o.value)
            return (
              <button
                key={o.value}
                onClick={() =>
                  onChange(
                    on ? value.filter((v) => v !== o.value) : [...(value ?? []), o.value],
                  )
                }
                className={[
                  'cursor-pointer rounded-xl border-[1.5px] px-[18px] py-2.5 text-sm font-bold transition-colors',
                  on
                    ? 'border-primary bg-primary-tint-2 text-primary-deep'
                    : 'border-line-2 bg-white text-body hover:bg-fill',
                ].join(' ')}
              >
                {on ? '✓ ' : ''}
                {o.label}
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}
