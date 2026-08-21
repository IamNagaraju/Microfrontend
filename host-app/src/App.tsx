import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Product from 'productApp/Product'
import Cart from 'cartApp/Cart'
import Header from './Header'
import Login from './Login'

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
      <Header />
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
        <Route
          path="/cart/*"
          element={<Cart />}
        />
        <Route
          path="/login"
          element={<Login />}
        />
      </Routes>
    </BrowserRouter>
  )
}

export default App