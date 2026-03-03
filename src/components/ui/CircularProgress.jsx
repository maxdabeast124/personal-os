const SIZE = 168
const STROKE = 12
const RADIUS = (SIZE - STROKE) / 2
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

function getProgressColor(value) {
  if (value >= 100) {
    return '#00ff87'
  }
  if (value >= 50) {
    return '#ffb800'
  }
  return '#ff4757'
}

export default function CircularProgress({ value }) {
  const safeValue = Number.isFinite(Number(value)) ? Number(value) : 0
  const clamped = Math.max(0, Math.min(100, safeValue))
  const offset = CIRCUMFERENCE * (1 - clamped / 100)
  const progressColor = getProgressColor(clamped)

  return (
    <div className="relative flex items-center justify-center">
      <svg className="h-40 w-40 -rotate-90" viewBox={`0 0 ${SIZE} ${SIZE}`}>
        <circle
          cx={SIZE / 2}
          cy={SIZE / 2}
          r={RADIUS}
          fill="none"
          stroke="rgba(255,255,255,0.1)"
          strokeWidth={STROKE}
        />
        <circle
          cx={SIZE / 2}
          cy={SIZE / 2}
          r={RADIUS}
          fill="none"
          stroke={progressColor}
          strokeLinecap="round"
          strokeWidth={STROKE}
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={offset}
          style={{ transition: 'stroke-dashoffset 350ms ease' }}
        />
      </svg>
      <div className="absolute text-center font-mono text-3xl font-semibold">
        {Math.round(clamped)}%
      </div>
    </div>
  )
}
