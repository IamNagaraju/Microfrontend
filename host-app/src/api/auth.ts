export interface User {
  id: number
  name: string
  email: string
  role: string
}

export async function login(
  email: string,
  password: string
) {
  const response = await fetch(
    'http://localhost:4000/api/auth/login',
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include',
      body: JSON.stringify({
        email,
        password,
      }),
    }
  )

  if (!response.ok) {
    throw new Error('Invalid credentials')
  }

  return response.json()
}

export async function getCurrentUser(): Promise<User> {
  const response = await fetch(
    'http://localhost:4000/api/auth/me',
    {
      credentials: 'include',
    }
  )

  if (!response.ok) {
    throw new Error('Not authenticated')
  }

  return response.json()
}