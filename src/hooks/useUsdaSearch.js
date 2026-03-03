import { useEffect, useRef, useState } from 'react'
import { searchUsdaFoods } from '../lib/usda'

export function useUsdaSearch() {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState([])
  const [searching, setSearching] = useState(false)

  const timeoutRef = useRef(null)
  const requestRef = useRef(0)

  useEffect(() => {
    return () => clearTimeout(timeoutRef.current)
  }, [])

  async function runSearch(nextQuery) {
    requestRef.current += 1
    const requestId = requestRef.current

    if (nextQuery.trim().length < 2) {
      setResults([])
      setSearching(false)
      return
    }

    clearTimeout(timeoutRef.current)
    timeoutRef.current = setTimeout(async () => {
      setSearching(true)
      try {
        const foods = await searchUsdaFoods(nextQuery)
        if (requestId === requestRef.current) {
          setResults(foods)
        }
      } catch {
        if (requestId === requestRef.current) {
          setResults([])
        }
      } finally {
        if (requestId === requestRef.current) {
          setSearching(false)
        }
      }
    }, 400)
  }

  function updateQuery(nextQuery) {
    setQuery(nextQuery)
    runSearch(nextQuery)
  }

  function reset() {
    clearTimeout(timeoutRef.current)
    requestRef.current += 1
    setQuery('')
    setResults([])
    setSearching(false)
  }

  return {
    query,
    results,
    searching,
    setQuery: updateQuery,
    reset,
  }
}
