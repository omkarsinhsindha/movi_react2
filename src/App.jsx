import { Routes, Route, Link } from "react-router-dom"
import AddMovie from "./pages/AddMovie"
import Movies from "./pages/Movies"

function App() {
  return (
    <div>
      <nav>
        <Link to="/add-movie">Add Movie</Link>
        <Link to="/movies">Movies</Link>
      </nav>

      <div className="container">
        <Routes>
          <Route path="/add-movie" element={<AddMovie />} />
          <Route path="/movies" element={<Movies />} />
        </Routes>
      </div>
    </div>
  )
}

export default App