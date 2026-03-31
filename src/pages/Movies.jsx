import { useContext } from "react"
import { MovieContext } from "../context/MovieContext"
import { useNavigate } from "react-router-dom"

export default function Movies() {
  const { movies, deleteMovie } = useContext(MovieContext)
  const navigate = useNavigate()

  return (
    <div>
      <h2>Movies</h2>

      <div className="grid">
        {movies.map((m) => (
          <div className="card" key={m.id}>
            <h3>{m.title}</h3>
            <p>{m.desc}</p>
            <p>{m.year}</p>

            <div className="actions">
              <button onClick={() => navigate("/add-movie", { state: m })}>
                Edit
              </button>

              <button onClick={() => deleteMovie(m.id)}>
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}