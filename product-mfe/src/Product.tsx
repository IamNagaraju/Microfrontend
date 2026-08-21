import {
    Routes,
    Route,
    Link,
    useParams,
} from 'react-router-dom'
import {
    Button,
} from '@company/ui'
import {
    QueryClient,
    QueryClientProvider,
    useQuery,
} from '@tanstack/react-query'
import { useMutation } from '@tanstack/react-query'

import { addToCart } from './api/cart'

import { getProduct } from './api/products'

const queryClient = new QueryClient()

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

    const {
        data: product,
        isLoading,
        isError,
    } = useQuery({
        queryKey: ['product', productId],
        queryFn: () => getProduct(productId!),
        enabled: !!productId,
    })

    const addToCartMutation = useMutation({
        mutationFn: () =>
            addToCart({
                productId: Number(productId),
                quantity: 1,
            }),

        onSuccess: () => {
            window.dispatchEvent(
                new CustomEvent('cartUpdated')
            )
        },
    })

    if (isLoading) {
        return <p>Loading product...</p>
    }

    if (isError) {
        return <p>Failed to load product.</p>
    }

    if (!product) {
        return <p>Product not found.</p>
    }

    return (
        <div>
            <h2>{product.name}</h2>

            <p>₹{product.price}</p>

            <p>{product.description}</p>

            <p>
                Category: {product.category}
            </p>

            <Button
                onClick={() => addToCartMutation.mutate()}
                disabled={addToCartMutation.isPending}
            >
                {addToCartMutation.isPending
                    ? 'Adding...'
                    : 'Add to Cart'}
            </Button>
        </div>
    )
}

function Product() {
    return (
        <QueryClientProvider client={queryClient}>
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
        </QueryClientProvider>
    )
}
export default Product