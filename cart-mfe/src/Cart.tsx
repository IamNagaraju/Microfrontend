import {
  QueryClient,
  QueryClientProvider,
  useQuery,
} from '@tanstack/react-query'

import { getCart } from './api/cart'

const queryClient = new QueryClient()

function CartContent() {
  const {
    data: cart,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ['cart'],
    queryFn: getCart,
  })

  if (isLoading) {
    return <p>Loading cart...</p>
  }

  if (isError) {
    return <p>Failed to load cart.</p>
  }

  return (
    <div>
      <h1>Shopping Cart</h1>

      {cart?.items.map((item) => (
        <div key={item.productId}>
          <p>
            Product ID: {item.productId}
          </p>

          <p>
            Quantity: {item.quantity}
          </p>
        </div>
      ))}
    </div>
  )
}

function Cart() {
  return (
    <QueryClientProvider client={queryClient}>
      <CartContent />
    </QueryClientProvider>
  )
}

export default Cart