/**
 * Doubles as the Yes/No pill toggle and the Single/Multi segmented control —
 * the design gives them identical styling.
 */
export default function PillToggle({ options, value, onChange }) {
  return (
    <div className="flex shrink-0 rounded-xl bg-fill-3 p-1">
      {options.map((o) => {
        const selected = o.value === value
        return (
          <button
            key={String(o.value)}
            onClick={() => onChange(o.value)}
            className={[
              'cursor-pointer rounded-[9px] px-5 py-[9px] text-sm font-bold transition-colors',
              selected
                ? 'bg-white text-teal-deep shadow-[0_2px_6px_rgba(20,40,43,.1)]'
                : 'bg-transparent text-faint',
            ].join(' ')}
          >
            {o.label}
          </button>
        )
      })}
    </div>
  )
}
