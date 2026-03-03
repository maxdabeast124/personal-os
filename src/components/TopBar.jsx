import { format } from 'date-fns'
import { getRecoveryMeta } from '../lib/recovery'

function getGreeting() {
  const hour = new Date().getHours()

  if (hour >= 5 && hour < 11) {
    return 'Good morning, Max 🌤️'
  }
  if (hour >= 11 && hour < 17) {
    return 'Good afternoon, Max ☀️'
  }
  if (hour >= 17 && hour < 21) {
    return 'Good evening, Max 🌆'
  }
  return 'Night mode, Max 🌙'
}

export default function TopBar({ today }) {
  const recoveryMeta = getRecoveryMeta(Number(today?.recovery_score))

  return (
    <header
      className="sticky top-0 z-20 border-b border-bg-border/90 bg-bg-base/95 backdrop-blur"
      style={{ boxShadow: `0 1px 16px ${recoveryMeta.borderColor}` }}
    >
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-3 px-4 py-4 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm text-text-muted">{format(new Date(), 'EEEE, MMMM d')}</p>
          <h1 className="text-xl font-semibold tracking-tight">{getGreeting()}</h1>
        </div>

        <div className="inline-flex items-center gap-2 rounded-full border border-bg-border bg-bg-card px-4 py-2">
          <span className="text-xs uppercase tracking-widest text-text-muted">Recovery</span>
          <span className={`text-sm font-semibold ${recoveryMeta.textClass}`}>{recoveryMeta.badge}</span>
        </div>
      </div>
    </header>
  )
}
