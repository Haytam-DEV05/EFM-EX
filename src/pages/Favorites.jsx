import ProductCard from "../components/ProductCard"

export default function Favorites({ favorites }) {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Favorites ❤️</h1>

      {favorites.length === 0 && (
        <p className="text-gray-500">No favorites yet.</p>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {favorites.map(product => (
          <ProductCard
            key={product.id}
            title={product.title}
            price={product.price}
            image={product.image}
          />
        ))}
      </div>
    </div>
  )
}
