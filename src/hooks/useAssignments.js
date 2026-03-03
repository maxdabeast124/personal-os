import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'

export function useAssignments() {
  const [assignments, setAssignments] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let isMounted = true

    async function loadAssignments() {
      setLoading(true)
      const { data, error: queryError } = await supabase
        .from('assignments')
        .select('*')
        .order('due_date', { ascending: true })

      if (!isMounted) {
        return
      }

      if (queryError) {
        setError(queryError.message)
        setAssignments([])
      } else {
        setError(null)
        setAssignments(Array.isArray(data) ? data : [])
      }

      setLoading(false)
    }

    loadAssignments()
    return () => {
      isMounted = false
    }
  }, [])

  return { assignments, loading, error }
}
