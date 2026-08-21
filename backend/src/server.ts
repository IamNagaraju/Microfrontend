import express from 'express'
import cors from 'cors'
import { products } from './data/products'
import { cart } from './data/cart'
import cookieParser from 'cookie-parser'
import authRoutes from './routes/auth'

const app = express()

app.use(
  cors({
    origin: 'http://localhost:5173',
    credentials: true,
  })
)
app.use(express.json())
app.use(cookieParser())

app.use('/api/auth', authRoutes)

app.get('/api/products', (req, res) => {
    res.json(products)
})

app.get('/api/cart', (req, res) => {
    res.json(cart)
})

app.post('/api/cart/items', (req, res) => {
    const { productId, quantity = 1 } = req.body

    const existingItem = cart.items.find(
        (item) => item.productId === productId
    )

    if (existingItem) {
        existingItem.quantity += quantity
    } else {
        cart.items.push({
            productId,
            quantity,
        })
    }

    res.status(201).json({
        message: 'Product added to cart',
        cart,
    })
})

app.get('/api/products/:id', (req, res) => {
    const id = Number(req.params.id)

    const product = products.find(
        (product) => product.id === id
    )

    if (!product) {
        return res.status(404).json({
            message: 'Product not found',
        })
    }

    res.json(product)
})

app.listen(4000, () => {
    console.log('Backend running on http://localhost:4000')
})