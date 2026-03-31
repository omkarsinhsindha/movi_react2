import { useState, useContext } from "react"
import { MovieContext } from "../context/MovieContext"
import { useNavigate, useLocation } from "react-router-dom"

export default function AddMovie() {
  const { addMovie, editMovie } = useContext(MovieContext)
  const navigate = useNavigate()
  const location = useLocation()

  const editData = location.state

  const [title, setTitle] = useState(editData ? editData.title : "")
  const [desc, setDesc] = useState(editData ? editData.desc : "")
  const [year, setYear] = useState(editData ? editData.year : "")

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!title || !desc || !year) return

    const movie = { title, desc, year }

    if (editData) {
      editMovie(editData.id, movie)
    } else {
      addMovie(movie)
    }

    navigate("/movies")
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>{editData ? "Edit Movie" : "Add Movie"}</h2>

      <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" />

      <input value={desc} onChange={(e) => setDesc(e.target.value)} placeholder="Description" />

      <input value={year} onChange={(e) => setYear(e.target.value)} placeholder="Year" />

      <button type="submit">Save</button>
    </form>
  )
}