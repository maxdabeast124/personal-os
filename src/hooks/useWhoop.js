import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'

export function useWhoop() {
  const [history, setHistory] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let isMounted = true

    async function loadWhoop() {
      setLoading(true)
      const { data, error: queryError } = await supabase
        .from('whoop_daily')
        .select('*')
        .order('date', { ascending: false })
        .limit(7)

      if (!isMounted) {
        return
      }

      if (queryError) {
        setError(queryError.message)
        setHistory([])
      } else {
        setError(null)
        setHistory(Array.isArray(data) ? data : [])
      }

      setLoading(false)
    }

    loadWhoop()
    return () => {
      isMounted = false
    }
  }, [])

  return {
    today: history[0] ?? null,
    history,
    loading,
    error,
  }
}
