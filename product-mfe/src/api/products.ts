export interface Product {
  id: number
  name: string
  category: string
  price: number
  description: string
}

export async function getProduct(
  productId: string
): Promise<Product> {
  const response = await fetch(
    `http://localhost:4000/api/products/${productId}`
  )

  if (!response.ok) {
    throw new Error('Failed to fetch product')
  }

  return response.json()
}