import './App.css'
import { Movies } from './components/Movies.jsx'
import { useMovies } from './hooks/useMovies.js'
import { useSearch } from './hooks/useSearch.jsx'

// https://www.omdbapi.com/?t=Avengers&apikey=62343cdc
function App() {
  const { error, search, updateSearch } = useSearch()
  const { loading, movies, getMovies } = useMovies({ search })

  const handleSubmit = (event) => {
    event.preventDefault()
    getMovies()
  }
  const handleChange = (event) => {
  const actualSearch = event.target.value
    if (actualSearch.startsWith(' ')) return
    updateSearch(actualSearch)
  }
  
  return (
    <>
    <h1>Movie Searcher</h1>
    <form className='form' onSubmit={handleSubmit}>
    <input onChange={handleChange} value={search} name='query' placeholder='Avengers, Black Panther, Matrix' className='searcher' type="text" />
    <button type='submit'>Search</button>
    </form>
    {error && <p>{error}</p> }
    <main>
      {
        loading ? 'cargando' : <Movies responseMovies={ movies } />
      }
    </main>
    </>
  ) 
}

export default App
