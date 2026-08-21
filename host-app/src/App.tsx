import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Product from 'productApp/Product'

function Home() {
  return (
    <div>
      <h2>Home</h2>
      <p>Welcome to our store.</p>
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Home</Link>
        {' | '}
        <Link to="/products">Products</Link>
      </nav>

      <hr />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route
          path="/products/*"
          element={<Product />}
        />
      </Routes>
    </BrowserRouter>
  )
}

export default App