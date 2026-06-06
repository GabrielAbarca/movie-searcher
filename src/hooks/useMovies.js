import { useState } from 'react'
import { searchMovies } from '../services/movies.js'

export function useMovies ({ search }) {
  const [responseMovies, setResponseMovies] = useState([])
  const [loading, setLoading] = useState(false)

      const getMovies = async () => {
       try {
        setLoading(true)
        const newMovies = await searchMovies({search})
        setResponseMovies(newMovies)
       }
       catch {
        throw new Error("error");
        
       }
       finally {
        setLoading(false)
       }
      }
      return { movies: responseMovies, getMovies, loading }
}