import { Router } from 'express'
import jwt from 'jsonwebtoken'
import { users } from '../data/users'
import { requireAuth } from '../middleware/auth'

const router = Router()

const JWT_SECRET = 'development-secret'

router.post('/login', (req, res) => {
  const { email, password } = req.body

  const user = users.find(
    (user) =>
      user.email === email &&
      user.password === password
  )

  if (!user) {
    return res.status(401).json({
      message: 'Invalid email or password',
    })
  }

  const token = jwt.sign(
    {
      userId: user.id,
      role: user.role,
    },
    JWT_SECRET,
    {
      expiresIn: '1h',
    }
  )

  res.cookie('accessToken', token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: false,
  })

  res.json({
    message: 'Login successful',
  })
})

router.get('/me', requireAuth, (req: any, res) => {
  const user = users.find(
    (user) => user.id === req.user.userId
  )

  if (!user) {
    return res.status(404).json({
      message: 'User not found',
    })
  }

  res.json({
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
  })
})

router.post('/logout', (req, res) => {
  res.clearCookie('accessToken')

  res.json({
    message: 'Logout successful',
  })
})

export default router