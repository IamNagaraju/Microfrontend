import {
  Routes,
  Route,
  Link,
  useParams,
} from 'react-router-dom'

function ProductList() {
  return (
    <div>
      <h2>Product List</h2>

      <div>
        <h3>iPhone 17</h3>
        <p>₹70,000</p>

        <Link to="/products/101">
          View Product
        </Link>
      </div>

      <div>
        <h3>MacBook</h3>
        <p>₹1,20,000</p>

        <Link to="/products/102">
          View Product
        </Link>
      </div>
    </div>
  )
}

function ProductDetails() {
  const { productId } = useParams()

  return (
    <div>
      <h2>Product Details</h2>

      <p>
        Product ID: {productId}
      </p>

      <button>
        Add to Cart
      </button>
    </div>
  )
}

function Product() {
  return (
    <Routes>
      <Route
        path="/"
        element={<ProductList />}
      />

      <Route
        path="/:productId"
        element={<ProductDetails />}
      />
    </Routes>
  )
}

export default Product