import { useState, useEffect, useRef } from 'react'

export function useSearch () {
  const [search, updateSearch] = useState('')
  const [error, setError] = useState()
  const isFirstInput = useRef(true)

  useEffect(() => {
    if (isFirstInput.current) {
        isFirstInput.current = search === ''
        return
    }
    if (search === '') {
      setError('You cannot search empty movies')
      return
    }
    if (search.match(/^\d+$/)) {
      setError('You cannot search movies with numbers')
      return
    }
    if ( search.length < 3 ) {
      setError('You must search at least 3 characters')
      return
    }
    setError(null)
  }, [search])

  return { error, updateSearch, search }
}