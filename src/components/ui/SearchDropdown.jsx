import { Search } from 'lucide-react'

export default function SearchDropdown({
  value,
  loading,
  results,
  onChange,
  onSelect,
  placeholder = 'Search food...',
}) {
  const hasResults = results.length > 0

  return (
    <div className="relative">
      <div className="flex items-center gap-2 rounded-lg border border-bg-border bg-bg-base/90 px-3 py-2">
        <Search size={16} className="text-text-muted" />
        <input
          type="text"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          className="w-full bg-transparent text-sm text-text-primary outline-none placeholder:text-text-muted"
        />
      </div>

      {(loading || hasResults) && (
        <div className="absolute z-20 mt-2 max-h-56 w-full overflow-y-auto rounded-lg border border-bg-border bg-bg-card p-2 shadow-xl thin-scrollbar">
          {loading && <p className="px-2 py-1 text-sm text-text-muted">Searching...</p>}
          {!loading &&
            results.map((item) => (
              <button
                key={item.fdcId}
                type="button"
                onClick={() => onSelect(item)}
                className="mb-1 w-full rounded-md px-2 py-2 text-left hover:bg-white/5"
              >
                <p className="truncate text-sm text-text-primary">{item.description}</p>
                <p className="text-xs text-text-muted">{item.caloriesPer100g} kcal / 100g</p>
              </button>
            ))}
        </div>
      )}
    </div>
  )
}
