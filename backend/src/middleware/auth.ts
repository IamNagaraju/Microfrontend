import { Request, Response, NextFunction } from 'express'
import jwt from 'jsonwebtoken'

const JWT_SECRET = 'development-secret'

export interface AuthRequest extends Request {
  user?: {
    userId: number
    role: string
  }
}

export function requireAuth(
  req: AuthRequest,
  res: Response,
  next: NextFunction
) {
  const token = req.cookies.accessToken

  if (!token) {
    return res.status(401).json({
      message: 'Authentication required',
    })
  }

  try {
    const payload = jwt.verify(
      token,
      JWT_SECRET
    ) as {
      userId: number
      role: string
    }

    req.user = payload

    next()
  } catch {
    return res.status(401).json({
      message: 'Invalid or expired token',
    })
  }
}