function ListOfMovies ({ movies }) {
      return (
      <ul className="movies">
        {
          movies.map(movie => (
            <li className="movie" key={movie.id}>
              <h3>{movie.title}</h3>
              <p>{movie.year}</p>
              <img src={movie.poster} alt={movie.title} />
            </li>
          ))
        }
      </ul>
      )
}

function NoMoviesResult () {
  return (
    <p>No movies found</p>
  )
}

export function Movies ({ responseMovies }) {
  
    const hasMovies = responseMovies?.length > 0
    return (
        hasMovies
        ? <ListOfMovies movies={responseMovies} />
        : <NoMoviesResult />
    )
}