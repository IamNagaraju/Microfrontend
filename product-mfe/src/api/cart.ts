export interface AddToCartRequest {
  productId: number
  quantity: number
}

export async function addToCart(
  data: AddToCartRequest
) {
  const response = await fetch(
    'http://localhost:4000/api/cart/items',
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    }
  )

  if (!response.ok) {
    throw new Error('Failed to add product to cart')
  }

  return response.json()
}