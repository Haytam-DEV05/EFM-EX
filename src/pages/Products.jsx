import { useEffect, useState } from "react"
import ProductCard from "../components/ProductCard"

export default function Products({ favorites, setFavorites }) {
  const [products, setProducts] = useState([])
  const [search, setSearch] = useState("")

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then(res => res.json())
      .then(data => setProducts(data))
  }, [])

  const addToFavorites = (product) => {
    const exists = favorites.find(item => item.id === product.id)
    if (!exists) {
      setFavorites([...favorites, product])
    }
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Products</h1>

      <input
        type="text"
        placeholder="Search product..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="border p-2 mb-6 w-full rounded"
      />

  
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {products
          .filter(product =>
            product.title.toLowerCase().includes(search.toLowerCase())
          )
          .map(product => (
            <ProductCard
              key={product.id}
              title={product.title}
              price={product.price}
              image={product.image}
              onFavorite={() => addToFavorites(product)}
            />
          ))}
      </div>
    </div>
  )
}
