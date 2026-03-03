export default function SkeletonCard({ rows = 6 }) {
  return (
    <div className="card-shell h-full animate-pulse">
      <div className="mb-6 h-6 w-32 rounded bg-white/10" />
      <div className="space-y-3">
        {Array.from({ length: rows }).map((_, index) => (
          <div key={index} className="h-4 rounded bg-white/10" />
        ))}
      </div>
    </div>
  )
}
