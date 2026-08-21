import {
    QueryClient,
    QueryClientProvider,
    useQuery,
} from '@tanstack/react-query'

import { getCart } from './api/cart'
import { Button, Card } from '@company/ui'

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
                <Card>
                    <h2>Product ID: {item.productId}</h2>

                    <p>
                        Quantity: {item.quantity}
                    </p>

                    <Button>
                        Remove
                    </Button>
                </Card>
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