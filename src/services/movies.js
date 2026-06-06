const API_key = '62343cdc'
export const searchMovies = async ({ search }) => {
    if (search === '') return null 
    if (search) {
        try {
            const response = await fetch(`https://www.omdbapi.com/?apikey=${API_key}&s=${search}`)
            const json = await response.json()

            const movies = json.Search
  
            return movies?.map(movie => ({
                id: movie.imdbID,
                title: movie.Title,
                poster: movie.Poster,
                year: movie.Year
              }))
        }
        catch( error ) {
            console.error('Error fetching movies:', error)
            throw new Error("No movies searched");
            
        }
      }
}