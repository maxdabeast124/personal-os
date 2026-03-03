import {
  differenceInCalendarDays,
  format,
  isBefore,
  isToday,
  isTomorrow,
  parseISO,
  startOfDay,
} from 'date-fns'
import { useAssignments } from '../hooks/useAssignments'
import SkeletonCard from './ui/SkeletonCard'

const COURSE_COLORS = [
  'border-emerald-500/35 bg-emerald-500/15 text-emerald-300',
  'border-sky-500/35 bg-sky-500/15 text-sky-300',
  'border-pink-500/35 bg-pink-500/15 text-pink-300',
  'border-orange-500/35 bg-orange-500/15 text-orange-300',
  'border-violet-500/35 bg-violet-500/15 text-violet-300',
]

function hashColor(value) {
  const seed = Array.from(value ?? '').reduce((acc, char) => acc + char.charCodeAt(0), 0)
  return COURSE_COLORS[seed % COURSE_COLORS.length]
}

function getUrgencyMeta(dateValue) {
  if (!dateValue) {
    return { label: '—', text: 'text-text-muted', row: 'bg-transparent' }
  }

  const dueDate = parseISO(dateValue)
  const today = startOfDay(new Date())

  if (isBefore(dueDate, today)) {
    return { label: 'Overdue', text: 'text-accent-red', row: 'bg-accent-red/10' }
  }
  if (isToday(dueDate)) {
    return { label: 'Due today', text: 'text-accent-amber', row: 'bg-accent-amber/10' }
  }
  if (isTomorrow(dueDate)) {
    return { label: 'Due tomorrow', text: 'text-accent-amber', row: 'bg-accent-amber/10' }
  }

  const daysAway = differenceInCalendarDays(dueDate, today)
  if (daysAway <= 3) {
    return { label: `In ${daysAway} days`, text: 'text-amber-300', row: 'bg-amber-400/10' }
  }

  return { label: format(dueDate, 'MMM d'), text: 'text-text-muted', row: 'bg-transparent' }
}

export default function AssignmentsCard() {
  const { assignments, loading } = useAssignments()

  if (loading) {
    return <SkeletonCard rows={8} />
  }

  const pendingCount = assignments.filter((item) => item.status === 'pending').length

  return (
    <section className="card-shell h-full">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-semibold">Assignments</h2>
        <span className="rounded-full bg-accent-amber/20 px-3 py-1 text-xs font-semibold text-accent-amber">
          {pendingCount} pending
        </span>
      </div>

      <div className="max-h-80 space-y-2 overflow-y-auto pr-1 thin-scrollbar">
        {assignments.length === 0 && <p className="text-sm text-text-muted">No assignments yet.</p>}

        {assignments.map((assignment) => {
          const urgency = getUrgencyMeta(assignment.due_date)

          return (
            <article
              key={assignment.id}
              className={`rounded-lg border border-bg-border/80 px-3 py-3 ${urgency.row}`}
            >
              <div className="mb-2 flex items-center justify-between gap-2">
                <span className={`rounded-md border px-2 py-0.5 text-xs ${hashColor(assignment.course)}`}>
                  {assignment.course}
                </span>
                <span className={`text-xs ${urgency.text}`}>{urgency.label}</span>
              </div>

              <p className="truncate text-sm font-medium text-text-primary">{assignment.title}</p>
              <div className="mt-1 flex justify-end text-xs text-text-muted">{assignment.points ?? 0} pts</div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
