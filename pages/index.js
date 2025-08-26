import { useState } from 'react'

export default function Home() {
  const [query, setQuery] = useState('')
  const [movies, setMovies] = useState([])
  const [error, setError] = useState(null)

  const searchMovies = async () => {
    setError(null)
    try {
      const res = await fetch(`/api/search?query=${query}`)
      const data = await res.json()
      if (data.Response === "True") {
        setMovies(data.Search)
      } else {
        setError("Movie not found")
        setMovies([])
      }
    } catch (err) {
      setError("Something went wrong")
    }
  }

  return (
    <div className="container">
      <h1>Movie Reviewer</h1>
      <input 
        type="text" 
        value={query} 
        onChange={(e) => setQuery(e.target.value)} 
        placeholder="Search for a movie..." 
      />
      <button onClick={searchMovies}>Search</button>
      {error && <p>{error}</p>}
      <div>
        {movies.map((movie) => (
          <div key={movie.imdbID} className="movie-card">
            <img src={movie.Poster} alt={movie.Title} />
            <div className="movie-details">
              <h2>{movie.Title}</h2>
              <p><strong>Year:</strong> {movie.Year}</p>
              <p><strong>Type:</strong> {movie.Type}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
