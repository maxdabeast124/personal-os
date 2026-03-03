import { useRef } from 'react'
import { useChecklist } from '../hooks/useChecklist'
import CircularProgress from './ui/CircularProgress'
import SkeletonCard from './ui/SkeletonCard'
import ToggleSwitch from './ui/ToggleSwitch'

const HABITS = [
  { icon: '💪', label: 'Lift', key: 'lift' },
  { icon: '🥊', label: 'MMA', key: 'mma' },
  { icon: '🥩', label: 'Protein (150g)', key: 'protein_150g' },
  { icon: '🥦', label: 'Fiber', key: 'fiber' },
  { icon: '🧘', label: 'Meditation', key: 'meditation' },
  { icon: '📚', label: 'Study Blocks (2+)', key: 'study_blocks', threshold: 2 },
  { icon: '💧', label: 'Water (128 oz)', key: 'water_oz', threshold: 128 },
]

export default function ChecklistCard() {
  const { data, loading, updateHabit, updateNotes } = useChecklist()
  const notesTimerRef = useRef(null)

  function queueNoteUpdate(nextText) {
    clearTimeout(notesTimerRef.current)
    notesTimerRef.current = setTimeout(() => {
      updateNotes(nextText)
    }, 700)
  }

  if (loading) {
    return <SkeletonCard rows={10} />
  }

  return (
    <section className="card-shell h-full">
      <div className="mb-5 flex justify-center">
        <CircularProgress value={data.completion_pct} />
      </div>

      <div className="space-y-2">
        {HABITS.map((habit) => {
          const current = Number(data[habit.key] ?? 0)
          const checked = habit.threshold ? current >= habit.threshold : Boolean(data[habit.key])
          const nextValue = habit.threshold ? (checked ? 0 : habit.threshold) : !checked

          return (
            <div
              key={habit.key}
              className="flex items-center justify-between rounded-lg border border-bg-border/70 bg-bg-base/60 px-3 py-2"
            >
              <p className="text-sm text-text-primary">
                <span className="mr-2">{habit.icon}</span>
                {habit.label}
              </p>
              <ToggleSwitch checked={checked} onChange={() => updateHabit(habit.key, nextValue)} />
            </div>
          )
        })}
      </div>

      <div className="mt-4">
        <p className="mb-2 text-xs uppercase tracking-widest text-text-muted">Notes</p>
        <textarea
          key={`${data.id ?? data.date}-notes`}
          defaultValue={data.notes ?? ''}
          onChange={(event) => queueNoteUpdate(event.target.value)}
          onBlur={(event) => updateNotes(event.target.value)}
          rows={3}
          placeholder="How did the day go?"
          className="w-full resize-none rounded-lg border border-bg-border bg-bg-base/70 p-3 text-sm text-text-primary outline-none placeholder:text-text-muted"
        />
      </div>
    </section>
  )
}
