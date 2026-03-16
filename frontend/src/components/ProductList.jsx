import ProductCard from "./ProductCard"

const products = [
  {
    id: 1,
    name: "Laptop",
    price: 800,
    image: "https://via.placeholder.com/300"
  },
  {
    id: 2,
    name: "Headphones",
    price: 120,
    image: "https://via.placeholder.com/300"
  },
  {
    id: 3,
    name: "Smartphone",
    price: 600,
    image: "https://via.placeholder.com/300"
  },
  {
    id: 4,
    name: "Shoes",
    price: 90,
    image: "https://via.placeholder.com/300"
  }
]

const ProductList = () => {
  return (
    <div className="max-w-6xl mx-auto py-10 px-4">

      <h2 className="text-2xl font-bold mb-6">
        Products
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">

        {products.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}

      </div>

    </div>
  )
}

export default ProductList