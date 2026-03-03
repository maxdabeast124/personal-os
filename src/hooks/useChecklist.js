import { format } from 'date-fns'
import { useCallback, useEffect, useMemo, useState } from 'react'
import {
  buildChecklistMapping,
  computeCompletion,
  normalizeChecklistRow,
  toChecklistPayload,
} from '../lib/checklist'
import { supabase } from '../lib/supabase'

export function useChecklist() {
  const today = useMemo(() => format(new Date(), 'yyyy-MM-dd'), [])
  const [loading, setLoading] = useState(true)
  const [mapping, setMapping] = useState(buildChecklistMapping())
  const [data, setData] = useState(
    normalizeChecklistRow(
      {
        date: today,
      },
      buildChecklistMapping(),
    ),
  )

  useEffect(() => {
    let isMounted = true

    async function loadChecklist() {
      setLoading(true)

      const [{ data: todayRow }, { data: latestRow }] = await Promise.all([
        supabase.from('daily_checklist').select('*').eq('date', today).maybeSingle(),
        supabase.from('daily_checklist').select('*').order('date', { ascending: false }).limit(1).maybeSingle(),
      ])

      if (!isMounted) {
        return
      }

      const inferredMapping = buildChecklistMapping(todayRow ?? latestRow ?? {})
      setMapping(inferredMapping)
      setData(normalizeChecklistRow(todayRow ?? { date: today }, inferredMapping))
      setLoading(false)
    }

    loadChecklist()
    return () => {
      isMounted = false
    }
  }, [today])

  const persist = useCallback(
    async (nextData) => {
      const payload = toChecklistPayload(mapping, {
        ...nextData,
        date: today,
        completion_pct: computeCompletion(nextData),
      })

      await supabase
        .from('daily_checklist')
        .upsert(payload, { onConflict: mapping.date ?? 'date', ignoreDuplicates: false })
    },
    [mapping, today],
  )

  const updateHabit = useCallback(
    async (column, value) => {
      let nextState = null
      setData((prev) => {
        nextState = {
          ...prev,
          [column]: value,
        }
        nextState.completion_pct = computeCompletion(nextState)
        return nextState
      })

      if (nextState) {
        await persist(nextState)
      }
    },
    [persist],
  )

  const updateNotes = useCallback(
    async (text) => {
      let nextState = null
      setData((prev) => {
        nextState = {
          ...prev,
          notes: text,
        }
        return nextState
      })

      if (nextState) {
        await persist(nextState)
      }
    },
    [persist],
  )

  return { data, loading, updateHabit, updateNotes }
}
