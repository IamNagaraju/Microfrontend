import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from './auth/AuthContext'

function Login() {
  const navigate = useNavigate()

  const { login } = useAuth()

  const [email, setEmail] = useState(
    'naga@example.com'
  )

  const [password, setPassword] = useState(
    'password123'
  )

  const [error, setError] = useState('')

  const handleSubmit = async (
    event: React.FormEvent
  ) => {
    event.preventDefault()

    try {
      setError('')

      await login(email, password)

      navigate('/products')
    } catch {
      setError('Invalid email or password')
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <h1>Login</h1>

      <input
        value={email}
        onChange={(event) =>
          setEmail(event.target.value)
        }
        placeholder="Email"
      />

      <input
        type="password"
        value={password}
        onChange={(event) =>
          setPassword(event.target.value)
        }
        placeholder="Password"
      />

      <button type="submit">
        Login
      </button>

      {error && <p>{error}</p>}
    </form>
  )
}

export default Login