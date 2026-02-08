export default function ProductCard({ title, price, image, onFavorite }) {
  return (
    <div className="border rounded-lg p-4 shadow relative">
      {onFavorite && (
        <button
          onClick={onFavorite}
          className="absolute top-2 right-2 text-red-500 text-xl"
        >
          ❤️
        </button>
      )}

      <img
        src={image}
        alt={title}
        className="h-40 mx-auto object-contain"
      />

      <h2 className="mt-4 font-semibold text-sm">{title}</h2>
      <p className="mt-2 text-green-600 font-bold">{price} $</p>
    </div>
  )
}
