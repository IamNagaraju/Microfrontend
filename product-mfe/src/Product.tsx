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
import styles from './Product.module.css'


import { addToCart } from './api/cart'

import { getProduct } from './api/products'

const queryClient = new QueryClient()

function ProductList() {
    return (
        <div className={styles.container}>
            <h2>Product List</h2>

            <div className={styles.list}>
                <div className={styles.card}>
                    <h3 className={styles.title}>
                        iPhone 17
                    </h3>

                    <p className={styles.price}>
                        ₹70,000
                    </p>

                    <Link
                        className={styles.link}
                        to="/products/101"
                    >
                        View Product
                    </Link>
                </div>

                <div className={styles.card}>
                    <h3 className={styles.title}>
                        MacBook
                    </h3>

                    <p className={styles.price}>
                        ₹1,20,000
                    </p>

                    <Link
                        className={styles.link}
                        to="/products/102"
                    >
                        View Product
                    </Link>
                </div>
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
        <div className={styles.container}>
            <div className={styles.details}>
                <h2 className={styles.title}>
                    {product.name}
                </h2>

                <p className={styles.price}>
                    ₹{product.price}
                </p>

                <p>
                    {product.description}
                </p>

                <p>
                    Category: {product.category}
                </p>

                <Button
                    onClick={() =>
                        addToCartMutation.mutate()
                    }
                    disabled={
                        addToCartMutation.isPending
                    }
                >
                    {addToCartMutation.isPending
                        ? 'Adding...'
                        : 'Add to Cart'}
                </Button>
            </div>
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