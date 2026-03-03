import { format } from 'date-fns'
import { useEffect, useMemo, useState } from 'react'
import { supabase } from '../lib/supabase'

const TOTAL_KEYS = ['calories', 'protein_g', 'carbs_g', 'fat_g', 'fiber_g']

export function useFoodLog() {
  const today = format(new Date(), 'yyyy-MM-dd')
  const [entries, setEntries] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let isMounted = true

    async function loadEntries() {
      setLoading(true)
      const { data, error } = await supabase
        .from('food_log')
        .select('*')
        .eq('date', today)
        .order('created_at', { ascending: false })

      if (!isMounted) {
        return
      }

      if (error) {
        setEntries([])
      } else {
        setEntries(Array.isArray(data) ? data : [])
      }

      setLoading(false)
    }

    loadEntries()
    return () => {
      isMounted = false
    }
  }, [today])

  const totals = useMemo(() => {
    return entries.reduce(
      (acc, entry) => {
        for (const key of TOTAL_KEYS) {
          const value = Number(entry?.[key] ?? 0)
          acc[key] += Number.isFinite(value) ? value : 0
        }
        return acc
      },
      { calories: 0, protein_g: 0, carbs_g: 0, fat_g: 0, fiber_g: 0 },
    )
  }, [entries])

  async function addEntry(item) {
    const payload = {
      date: today,
      meal: item.meal,
      food_name: item.food_name,
      calories: Number(item.calories ?? 0),
      protein_g: Number(item.protein_g ?? 0),
      carbs_g: Number(item.carbs_g ?? 0),
      fat_g: Number(item.fat_g ?? 0),
      fiber_g: Number(item.fiber_g ?? 0),
      serving_size: item.serving_size,
    }

    const { data, error } = await supabase.from('food_log').insert(payload).select().single()
    if (!error && data) {
      setEntries((prev) => [data, ...prev])
    }
    return { error }
  }

  async function deleteEntry(id) {
    const { error } = await supabase.from('food_log').delete().eq('id', id)
    if (!error) {
      setEntries((prev) => prev.filter((entry) => entry.id !== id))
    }
    return { error }
  }

  return { entries, totals, loading, addEntry, deleteEntry }
}
