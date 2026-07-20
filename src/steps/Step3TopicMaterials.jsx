import { useMemo, useRef, useState } from 'react'
import { Check, FileText, Plus, Search, Upload, X } from 'lucide-react'
import { ACCEPTED_DOCS } from '../wizard/constants'
import { CEFR_LEVELS, GRADES, THEMES, THEME_ICONS, filterTopics } from '../wizard/topics'
import { useWizard } from '../wizard/WizardContext'

const cardClass =
  'rounded-[20px] border border-line bg-white p-8 shadow-[0_1px_2px_rgba(39,19,68,.04),0_12px_30px_rgba(39,19,68,.05)]'
const inputClass =
  'w-full rounded-xl border-[1.5px] border-line-2 bg-white px-[15px] py-[13px] text-[15px] text-ink outline-none placeholder:text-[#A9A9B6] focus:border-primary'
const labelClass = 'mb-[9px] block text-sm font-bold'

const kb = (bytes) =>
  bytes > 1024 * 1024
    ? `${(bytes / 1024 / 1024).toFixed(1)} MB`
    : `${Math.max(1, Math.round(bytes / 1024))} KB`

function LevelPills({ value, onChange, allowAny = true }) {
  return (
    <div className="flex flex-wrap gap-2">
      {allowAny && (
        <button
          onClick={() => onChange('')}
          className={[
            'cursor-pointer rounded-[11px] border-[1.5px] px-[15px] py-2 text-[13px] font-bold transition-colors',
            value === ''
              ? 'border-primary bg-primary-tint-2 text-primary-deep'
              : 'border-line-2 bg-white text-faint hover:bg-fill',
          ].join(' ')}
        >
          Any
        </button>
      )}
      {CEFR_LEVELS.map((l) => {
        const on = value === l.id
        return (
          <button
            key={l.id}
            onClick={() => onChange(l.id)}
            title={l.blurb}
            className={[
              'cursor-pointer rounded-[11px] border-[1.5px] px-[15px] py-2 text-[13px] font-extrabold transition-colors',
              on
                ? 'border-primary bg-primary text-white shadow-[0_4px_12px_rgba(255,72,128,.3)]'
                : 'border-line-2 bg-white text-body hover:bg-fill',
            ].join(' ')}
          >
            {l.id}
          </button>
        )
      })}
    </div>
  )
}

function TopicRow({ row, selected, onSelect }) {
  return (
    <button
      onClick={onSelect}
      className={[
        'flex w-full items-start gap-3.5 rounded-[15px] border-[1.5px] p-4 text-left transition-all',
        selected
          ? 'border-primary bg-primary-tint shadow-[0_8px_20px_rgba(255,72,128,.14)]'
          : 'border-line-3 bg-white hover:border-line-2 hover:bg-fill',
      ].join(' ')}
    >
      <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-fill-3 text-[19px]">
        {THEME_ICONS[row.theme] ?? '📚'}
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <div className="text-[14.5px] font-bold text-ink">{row.topic}</div>
          {row.custom && (
            <span className="rounded-md bg-[#FFF7E0] px-1.5 py-[2px] text-[10.5px] font-extrabold text-ink">
              YOURS
            </span>
          )}
        </div>
        <div className="mt-[3px] text-[12.5px] text-muted-2">{row.canDo}</div>
        <div className="mt-2 flex flex-wrap items-center gap-1.5">
          {[row.grade, row.theme].map((tag) => (
            <span
              key={tag}
              className="rounded-md bg-fill-3 px-2 py-[3px] text-[11px] font-bold text-muted"
            >
              {tag}
            </span>
          ))}
          <span className="rounded-md bg-sky-tint px-2 py-[3px] text-[11px] font-extrabold text-sky-dark">
            {row.cefr}
          </span>
        </div>
      </div>
      {selected && (
        <div className="flex size-[24px] shrink-0 items-center justify-center rounded-full bg-primary text-white">
          <Check size={14} strokeWidth={3.5} />
        </div>
      )}
    </button>
  )
}

function CustomTopicForm({ onCancel }) {
  const { language, addCustomTopic } = useWizard()
  const [draft, setDraft] = useState({ grade: '', theme: '', cefr: '', topic: '' })
  const complete = draft.grade && draft.theme && draft.cefr && draft.topic.trim()
  const upd = (patch) => setDraft((d) => ({ ...d, ...patch }))

  return (
    <div className="rounded-[16px] border-[1.5px] border-dashed border-line-2 bg-fill p-6">
      <div className="mb-1 text-[15px] font-bold">Add your own topic</div>
      <div className="mb-5 text-[13px] text-faint">
        The library needs every field so the AI can pitch the content correctly. It'll be saved
        for {language} and reusable next time.
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label htmlFor="c-grade" className={labelClass}>
            Grade
          </label>
          <select
            id="c-grade"
            value={draft.grade}
            onChange={(e) => upd({ grade: e.target.value })}
            className={`${inputClass} cursor-pointer font-semibold`}
          >
            <option value="">Select a grade…</option>
            {GRADES.map((g) => (
              <option key={g}>{g}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="c-theme" className={labelClass}>
            Theme
          </label>
          <select
            id="c-theme"
            value={draft.theme}
            onChange={(e) => upd({ theme: e.target.value })}
            className={`${inputClass} cursor-pointer font-semibold`}
          >
            <option value="">Select a theme…</option>
            {THEMES.map((th) => (
              <option key={th}>{th}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-4">
        <div className={labelClass}>CEFR level</div>
        <LevelPills value={draft.cefr} onChange={(v) => upd({ cefr: v })} allowAny={false} />
      </div>

      <div className="mt-4">
        <label htmlFor="c-topic" className={labelClass}>
          Topic
        </label>
        <input
          id="c-topic"
          value={draft.topic}
          onChange={(e) => upd({ topic: e.target.value })}
          placeholder="e.g. Renewable energy in our city"
          className={inputClass}
        />
      </div>

      <div className="mt-5 flex gap-3">
        <button
          onClick={() => {
            if (!complete) return
            addCustomTopic(draft)
            onCancel()
          }}
          disabled={!complete}
          className={[
            'flex items-center gap-2 rounded-xl px-[22px] py-3 text-[14.5px] font-extrabold',
            complete
              ? 'cursor-pointer bg-linear-[135deg,var(--color-primary),var(--color-primary-dark)] text-white shadow-[0_8px_18px_rgba(255,72,128,.28)]'
              : 'cursor-not-allowed bg-[#E5DDD0] text-faint-2',
          ].join(' ')}
        >
          <Plus size={16} strokeWidth={3} /> Add & use this topic
        </button>
        <button
          onClick={onCancel}
          className="cursor-pointer rounded-xl border-[1.5px] border-line-2 bg-white px-[22px] py-3 text-[14.5px] font-bold text-body hover:bg-fill"
        >
          Cancel
        </button>
      </div>
      {!complete && (
        <div className="mt-3 text-[12.5px] font-semibold text-faint-2">
          Fill in grade, theme, CEFR level and topic to continue.
        </div>
      )}
    </div>
  )
}

function Materials() {
  const { materials, addMaterials, removeMaterial } = useWizard()
  const fileRef = useRef(null)

  return (
    <div className={cardClass}>
      <div className="mb-1 text-[15px] font-bold">Reference materials</div>
      <div className="mb-4 text-[13px] text-faint">
        Upload a PDF, worksheet or reading the AI should build the content from — optional.
      </div>

      <button
        onClick={() => fileRef.current?.click()}
        className="flex w-full cursor-pointer flex-col items-center gap-2 rounded-[15px] border-[1.5px] border-dashed border-line-2 bg-fill px-6 py-8 transition-colors hover:border-primary hover:bg-primary-tint"
      >
        <div className="flex size-11 items-center justify-center rounded-xl bg-white text-primary shadow-[0_4px_12px_rgba(39,19,68,.06)]">
          <Upload size={19} />
        </div>
        <div className="text-[14px] font-bold text-ink">Click to upload documents</div>
        <div className="text-[12.5px] text-faint">PDF, DOC, DOCX or TXT</div>
      </button>
      <input
        ref={fileRef}
        type="file"
        multiple
        accept={ACCEPTED_DOCS}
        onChange={(e) => {
          addMaterials(e.target.files)
          e.target.value = ''
        }}
        className="hidden"
      />

      {materials.length > 0 && (
        <div className="mt-4 flex flex-col gap-2">
          {materials.map((m) => (
            <div
              key={m.id}
              className="flex items-center gap-3 rounded-xl border border-line-3 bg-fill px-3.5 py-3"
            >
              <div className="flex size-9 shrink-0 items-center justify-center rounded-[10px] bg-white text-primary">
                <FileText size={17} />
              </div>
              <div className="min-w-0 flex-1">
                <div className="truncate text-[13.5px] font-bold text-ink">{m.name}</div>
                <div className="text-[12px] text-faint-2">{kb(m.size)}</div>
              </div>
              <button
                onClick={() => removeMaterial(m.id)}
                aria-label={`Remove ${m.name}`}
                className="flex size-8 cursor-pointer items-center justify-center rounded-lg bg-white text-faint hover:text-primary"
              >
                <X size={15} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default function Step3TopicMaterials() {
  const {
    language,
    library,
    filters,
    setFilter,
    topicId,
    set,
    selectedTopic,
    notes,
    palette,
    cyclePalette,
  } = useWizard()
  const [adding, setAdding] = useState(false)

  const results = useMemo(
    () => filterTopics(library, { ...filters, language }),
    [library, filters, language],
  )

  return (
    <div className="ef-fade flex max-w-[880px] flex-col gap-6">
      <div className={cardClass}>
        <div className="mb-1 text-[15px] font-bold">Pick a topic</div>
        <div className="mb-5 text-[13px] text-faint">
          Filter the {language} library by grade, level and theme.
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label htmlFor="f-grade" className={labelClass}>
              Grade
            </label>
            <select
              id="f-grade"
              value={filters.grade}
              onChange={(e) => setFilter('grade', e.target.value)}
              className={`${inputClass} cursor-pointer font-semibold`}
            >
              <option value="">Any grade</option>
              {GRADES.map((g) => (
                <option key={g}>{g}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="f-theme" className={labelClass}>
              Theme
            </label>
            <select
              id="f-theme"
              value={filters.theme}
              onChange={(e) => setFilter('theme', e.target.value)}
              className={`${inputClass} cursor-pointer font-semibold`}
            >
              <option value="">Any theme</option>
              {THEMES.map((th) => (
                <option key={th}>{th}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-4">
          <div className={labelClass}>CEFR level</div>
          <LevelPills value={filters.cefr} onChange={(v) => setFilter('cefr', v)} />
        </div>

        <div className="relative mt-4">
          <Search
            size={16}
            className="pointer-events-none absolute top-1/2 left-[15px] -translate-y-1/2 text-faint-2"
          />
          <input
            value={filters.search}
            onChange={(e) => setFilter('search', e.target.value)}
            placeholder="Search topics…"
            aria-label="Search topics"
            className={`${inputClass} pl-[42px]`}
          />
        </div>

        <div className="mt-5 mb-3 flex items-center justify-between">
          <div className="text-[12.5px] font-bold tracking-[.05em] text-faint-2">
            {results.length} TOPIC{results.length === 1 ? '' : 'S'}
          </div>
          {!adding && (
            <button
              onClick={() => setAdding(true)}
              className="flex cursor-pointer items-center gap-1.5 text-[13px] font-extrabold text-primary-deep hover:underline"
            >
              <Plus size={15} strokeWidth={3} /> Add your own
            </button>
          )}
        </div>

        {adding ? (
          <CustomTopicForm onCancel={() => setAdding(false)} />
        ) : results.length === 0 ? (
          <div className="rounded-[15px] border-[1.5px] border-dashed border-line-2 bg-fill px-6 py-10 text-center">
            <div className="mb-1.5 text-[22px]">🔍</div>
            <div className="text-[14.5px] font-bold">No topics match these filters</div>
            <div className="mt-1 text-[13px] text-muted-2">
              Loosen a filter, or add your own topic.
            </div>
          </div>
        ) : (
          <div className="flex max-h-[420px] flex-col gap-2.5 overflow-y-auto pr-1">
            {results.map((row) => (
              <TopicRow
                key={row.id}
                row={row}
                selected={row.id === topicId}
                onSelect={() => set({ topicId: row.id })}
              />
            ))}
          </div>
        )}
      </div>

      <Materials />

      <div className={cardClass}>
        <label htmlFor="notes" className="mb-[9px] block text-[15px] font-bold">
          Extra notes <span className="font-medium text-[#A9A9B6]">— optional</span>
        </label>
        <div className="mb-3 text-[13px] text-faint">
          Anything else the AI should know about your class.
        </div>
        <textarea
          id="notes"
          value={notes}
          onChange={(e) => set({ notes: e.target.value })}
          placeholder="e.g. Several students are new to the language — keep instructions short."
          className={`${inputClass} min-h-[100px] resize-y leading-normal`}
        />

        <div className="mt-6 flex items-center justify-between gap-5 border-t border-line-4 pt-6">
          <div>
            <div className="text-[15px] font-bold">Colour palette</div>
            <div className="mt-[3px] text-[13px] text-faint">
              Sets the look of the generated content.
            </div>
          </div>
          <button
            onClick={cyclePalette}
            className="flex cursor-pointer items-center gap-3 rounded-xl border-[1.5px] border-line-2 bg-white px-4 py-2.5 hover:bg-fill"
          >
            <div className="flex gap-1">
              {palette.colors.map((c) => (
                <div key={c} className="size-[18px] rounded-md" style={{ background: c }} />
              ))}
            </div>
            <span className="text-[13.5px] font-bold text-body">{palette.name}</span>
          </button>
        </div>
      </div>

      {selectedTopic && (
        <div className="flex items-center gap-2.5 rounded-[14px] border border-line-primary bg-primary-tint px-[18px] py-3.5 text-[13.5px]">
          <Check size={16} strokeWidth={3} className="shrink-0 text-primary" />
          <span className="font-semibold text-body">
            Teaching <strong className="font-extrabold text-ink">{selectedTopic.topic}</strong> ·{' '}
            {selectedTopic.grade} · {selectedTopic.cefr}
          </span>
        </div>
      )}
    </div>
  )
}
