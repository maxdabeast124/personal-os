import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
} from 'recharts'
import { format } from 'date-fns'
import { getRecoveryMeta } from '../lib/recovery'
import SkeletonCard from './ui/SkeletonCard'

const METRICS = [
  { key: 'hrv', label: 'HRV', suffix: ' ms' },
  { key: 'resting_hr', label: 'Resting HR', suffix: ' bpm' },
  { key: 'strain', label: 'Strain', suffix: '' },
  { key: 'sleep_score', label: 'Sleep Score', suffix: '%' },
  { key: 'total_sleep_hrs', label: 'Total Sleep', suffix: ' hrs' },
  { key: 'sleep_efficiency', label: 'Sleep Efficiency', suffix: '%' },
]

function formatMetric(value, suffix = '') {
  if (value === null || value === undefined || Number.isNaN(Number(value))) {
    return '—'
  }

  const numeric = Number(value)
  const formatted = Number.isInteger(numeric) ? String(numeric) : numeric.toFixed(1)
  return `${formatted}${suffix}`
}

function ChartTooltip({ active, payload }) {
  if (!active || !payload?.[0]) {
    return null
  }

  return (
    <div className="rounded-md border border-bg-border bg-bg-card px-2 py-1 text-xs text-text-primary">
      Recovery: {payload[0].value}%
    </div>
  )
}

export default function WhoopCard({ today, history, loading }) {
  if (loading) {
    return <SkeletonCard rows={8} />
  }

  const recoveryScore = Number(today?.recovery_score)
  const recoveryMeta = getRecoveryMeta(recoveryScore)

  const chartData = [...history]
    .reverse()
    .map((row) => ({
      date: row.date,
      recovery_score: Number(row.recovery_score ?? 0),
    }))

  return (
    <section className="card-shell h-full">
      <p className="mb-1 text-sm text-text-muted">Today</p>
      <div className={`mb-5 flex items-end gap-1 font-mono text-6xl font-semibold ${recoveryMeta.textClass}`}>
        <span>{Number.isFinite(recoveryScore) ? recoveryScore : '—'}</span>
        <span className="text-2xl">%</span>
      </div>

      <div className="mb-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
        {METRICS.map((metric) => (
          <div key={metric.key} className="rounded-lg border border-bg-border/80 bg-bg-base/60 p-3">
            <p className="mb-1 text-xs text-text-muted">{metric.label}</p>
            <p className="font-mono text-lg">{formatMetric(today?.[metric.key], metric.suffix)}</p>
          </div>
        ))}
      </div>

      <div className="h-28">
        <div className="mb-2 flex items-center justify-between text-xs text-text-muted">
          <span>Recovery trend</span>
          <span>{chartData[0]?.date ? format(new Date(chartData[0].date), 'MMM d') : '—'}</span>
        </div>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData} margin={{ top: 4, right: 0, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="recoveryGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={recoveryMeta.chartStart} stopOpacity={0.75} />
                <stop offset="100%" stopColor={recoveryMeta.chartEnd} stopOpacity={0.05} />
              </linearGradient>
            </defs>
            <CartesianGrid vertical={false} stroke="rgba(255,255,255,0.06)" />
            <Tooltip content={<ChartTooltip />} cursor={false} />
            <Area
              dataKey="recovery_score"
              type="monotone"
              stroke={recoveryMeta.chartStart}
              strokeWidth={2}
              fill="url(#recoveryGradient)"
              dot={false}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </section>
  )
}
