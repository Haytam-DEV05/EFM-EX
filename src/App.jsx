import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom"
import { useState } from "react"
import Home from "./pages/Home"
import Products from "./pages/Products"
import Favorites from "./pages/Favorites"

export default function App() {
  const [favorites, setFavorites] = useState([])

  return (
    <BrowserRouter>
      <nav className="flex gap-6 p-4 bg-gray-800 text-white">
        <NavLink to="/" className="hover:text-yellow-400">Home</NavLink>
        <NavLink to="/products" className="hover:text-yellow-400">Products</NavLink>
        <NavLink to="/favorites" className="hover:text-yellow-400">Favorites</NavLink>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/products"
          element={
            <Products
              favorites={favorites}
              setFavorites={setFavorites}
            />
          }
        />
        <Route
          path="/favorites"
          element={<Favorites favorites={favorites} />}
        />
      </Routes>
    </BrowserRouter>
  )
}
