export interface CartItem {
  productId: number
  quantity: number
}

export interface Cart {
  items: CartItem[]
}

export async function getCart(): Promise<Cart> {
  const response = await fetch(
    'http://localhost:4000/api/cart'
  )

  if (!response.ok) {
    throw new Error('Failed to fetch cart')
  }

  return response.json()
}