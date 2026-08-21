import { useEffect, useState } from 'react'
import { useAuth } from './auth/AuthContext'
import { useTheme } from './theme/ThemeProvider'

async function getCartCount() {
    const response = await fetch(
        'http://localhost:4000/api/cart'
    )

    if (!response.ok) {
        throw new Error('Failed to fetch cart')
    }

    const cart = await response.json()

    return cart.items.reduce(
        (total: number, item: { quantity: number }) =>
            total + item.quantity,
        0
    )
}

function Header() {
    const {
        user,
        loading,
        logout,
    } = useAuth()
    const { theme, toggleTheme } = useTheme()
    const [cartCount, setCartCount] = useState(0)

    useEffect(() => {
        const loadCartCount = async () => {
            try {
                const count = await getCartCount()
                setCartCount(count)
            } catch {
                setCartCount(0)
            }
        }

        loadCartCount()

        const handleCartUpdated = () => {
            loadCartCount()
        }

        window.addEventListener(
            'cartUpdated',
            handleCartUpdated
        )

        return () => {
            window.removeEventListener(
                'cartUpdated',
                handleCartUpdated
            )
        }
    }, [])

    return (
        <header>
            <h2>My Store</h2>

            {loading ? (
                <span>Loading...</span>
            ) : user ? (
                <>
                    <span>
                        Welcome, {user.name}
                    </span>

                    <button onClick={logout}>
                        Logout
                    </button>
                </>
            ) : (
                <a href="/login">
                    Login
                </a>
            )}

            <span>
                🛒 Cart ({cartCount})
            </span>
            <button onClick={toggleTheme}>
                {theme === 'light'
                    ? '🌙 Dark'
                    : '☀️ Light'}
            </button>
        </header>
    )
}

export default Header