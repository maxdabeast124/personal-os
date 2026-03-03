import SegmentedControl from './SegmentedControl'

const MEALS = ['Breakfast', 'Lunch', 'Dinner', 'Snack']

export default function FoodEntryForm({ selectedFood, meal, setMeal, grams, setGrams, scaled, onAdd }) {
  if (!selectedFood) {
    return null
  }

  return (
    <div className="mt-3 space-y-3 rounded-lg border border-bg-border bg-bg-base/60 p-3">
      <p className="truncate text-sm">{selectedFood.description}</p>
      <SegmentedControl options={MEALS} value={meal} onChange={setMeal} />

      <label className="block text-xs text-text-muted">
        Serving (g)
        <input
          type="number"
          min="1"
          value={grams}
          onChange={(event) => setGrams(event.target.value)}
          className="mt-1 w-full rounded-md border border-bg-border bg-bg-card px-2 py-1 text-sm outline-none"
        />
      </label>

      <p className="font-mono text-xs text-text-muted">
        {scaled.calories} cal / P {scaled.protein_g} / C {scaled.carbs_g} / F {scaled.fat_g}
      </p>

      <button
        type="button"
        onClick={onAdd}
        className="w-full rounded-md bg-accent-green/20 py-2 text-sm font-semibold text-accent-green hover:bg-accent-green/30"
      >
        Add
      </button>
    </div>
  )
}
