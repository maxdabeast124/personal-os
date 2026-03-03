export default function SegmentedControl({ options, value, onChange }) {
  return (
    <div className="grid grid-cols-4 gap-1 rounded-lg bg-white/5 p-1">
      {options.map((option) => (
        <button
          key={option}
          type="button"
          onClick={() => onChange(option)}
          className={`rounded-md px-2 py-1 text-xs transition ${
            option === value
              ? 'bg-accent-green/20 text-accent-green'
              : 'text-text-muted hover:text-text-primary'
          }`}
        >
          {option}
        </button>
      ))}
    </div>
  )
}
