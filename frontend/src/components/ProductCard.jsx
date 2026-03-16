const ProductCard = ({ product }) => {
  return (
    <div className="border rounded-lg p-4 shadow hover:shadow-lg transition">

      <img
        src={product.image}
        alt={product.name}
        className="w-full h-48 object-cover mb-4"
      />

      <h2 className="text-lg font-semibold">
        {product.name}
      </h2>

      <p className="text-gray-600">
        ${product.price}
      </p>

      <button className="mt-3 bg-black text-white px-4 py-2 rounded w-full">
        Add to Cart
      </button>

    </div>
  )
}

export default ProductCard