import { createContext, useState, useEffect } from "react"
import { db } from "../firebase/firebase"
import { ref, push, onValue, remove, update } from "firebase/database"

export const MovieContext = createContext()

export default function MovieProvider({ children }) {
  const [movies, setMovies] = useState([])

  useEffect(() => {
    const movieRef = ref(db, "movies")

    onValue(movieRef, (snapshot) => {
      const data = snapshot.val() || {}
      const list = Object.keys(data).map((id) => ({
        id,
        ...data[id]
      }))
      setMovies(list)
    })
  }, [])

  const addMovie = async (movie) => {
    await push(ref(db, "movies"), movie)
  }

  const deleteMovie = async (id) => {
    await remove(ref(db, "movies/" + id))
  }

  const editMovie = async (id, movie) => {
    await update(ref(db, "movies/" + id), movie)
  }

  return (
    <MovieContext.Provider value={{ movies, addMovie, deleteMovie, editMovie }}>
      {children}
    </MovieContext.Provider>
  )
}