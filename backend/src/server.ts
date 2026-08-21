import express from 'express'
import cors from 'cors'
import { products } from './data/products'

const app = express()

app.use(cors())
app.use(express.json())

app.get('/api/products', (req, res) => {
  res.json(products)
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