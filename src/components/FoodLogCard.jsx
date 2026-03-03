import { Trash2 } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useFoodLog } from '../hooks/useFoodLog'
import { useUsdaSearch } from '../hooks/useUsdaSearch'
import { scaleMetrics, toFoodMetrics } from '../lib/usda'
import FoodEntryForm from './ui/FoodEntryForm'
import ProgressBar from './ui/ProgressBar'
import SearchDropdown from './ui/SearchDropdown'
import SkeletonCard from './ui/SkeletonCard'

export default function FoodLogCard() {
  const { entries, totals, loading, addEntry, deleteEntry } = useFoodLog()
  const search = useUsdaSearch()
  const [selectedFood, setSelectedFood] = useState(null)
  const [meal, setMeal] = useState('Breakfast')
  const [grams, setGrams] = useState(100)

  const scaled = useMemo(() => {
    const metrics = selectedFood ? toFoodMetrics(selectedFood) : { calories: 0, protein_g: 0, carbs_g: 0, fat_g: 0, fiber_g: 0 }
    return scaleMetrics(metrics, grams)
  }, [selectedFood, grams])

  async function handleAdd() {
    if (!selectedFood) {
      return
    }

    await addEntry({
      meal,
      food_name: selectedFood.description,
      calories: scaled.calories,
      protein_g: scaled.protein_g,
      carbs_g: scaled.carbs_g,
      fat_g: scaled.fat_g,
      fiber_g: scaled.fiber_g,
      serving_size: `${grams} g`,
    })

    setSelectedFood(null)
    setGrams(100)
    search.reset()
  }

  if (loading) {
    return <SkeletonCard rows={10} />
  }

  return (
    <section className="card-shell h-full">
      <h2 className="mb-3 text-lg font-semibold">Food Log</h2>

      <div className="mb-4 space-y-2 text-sm">
        <p className="font-mono">Calories: {Math.round(totals.calories)} / — kcal</p>
        <div>
          <p className="mb-1 font-mono">Protein: {totals.protein_g.toFixed(1)} / 150g</p>
          <ProgressBar value={totals.protein_g} max={150} activeColor={totals.protein_g >= 150 ? '#00ff87' : '#ffb800'} />
        </div>
        <div className="font-mono text-text-muted">
          Carbs: {totals.carbs_g.toFixed(1)}g | Fat: {totals.fat_g.toFixed(1)}g
        </div>
      </div>

      <SearchDropdown
        value={search.query}
        loading={search.searching}
        results={search.results}
        onChange={search.setQuery}
        onSelect={(item) => setSelectedFood(item)}
      />

      <FoodEntryForm
        selectedFood={selectedFood}
        meal={meal}
        setMeal={setMeal}
        grams={grams}
        setGrams={setGrams}
        scaled={scaled}
        onAdd={handleAdd}
      />

      <div className="mt-4 max-h-52 space-y-2 overflow-y-auto pr-1 thin-scrollbar">
        {entries.length === 0 && <p className="text-sm text-text-muted">No entries logged today.</p>}

        {entries.map((entry) => (
          <div key={entry.id} className="rounded-lg border border-bg-border/80 bg-bg-base/60 px-3 py-2 text-sm">
            <div className="mb-1 flex items-center justify-between gap-2">
              <span className="rounded-md bg-white/10 px-2 py-0.5 text-xs text-text-muted">{entry.meal ?? 'Meal'}</span>
              <button type="button" onClick={() => deleteEntry(entry.id)} className="text-text-muted hover:text-accent-red">
                <Trash2 size={15} />
              </button>
            </div>
            <p className="truncate">{entry.food_name}</p>
            <p className="font-mono text-xs text-text-muted">
              {Math.round(entry.calories ?? 0)} cal | P {Number(entry.protein_g ?? 0).toFixed(1)} C{' '}
              {Number(entry.carbs_g ?? 0).toFixed(1)} F {Number(entry.fat_g ?? 0).toFixed(1)}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
