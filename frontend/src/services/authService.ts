const BASE_URL = 'http://localhost:5000'

export interface LoginResponse {
  token: string
  role: string
}

interface ApiError extends Error {
  status?: number
}

async function handleResponse<T>(response: Response): Promise<T> {
  const isJson = response.headers.get('content-type')?.includes('application/json')
  const data = isJson ? await response.json() : null

  if (!response.ok) {
    const error: ApiError = new Error(data?.message || 'Something went wrong. Please try again.')
    error.status = response.status
    throw error
  }

  return data as T
}

export async function registerUser(payload: {
  fullName: string
  email: string
  password: string
}) {
  const response = await fetch(`${BASE_URL}/api/auth/register`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  })

  return handleResponse<{ message?: string }>(response)
}

export async function loginUser(payload: { email: string; password: string }) {
  const response = await fetch(`${BASE_URL}/api/auth/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  })

  return handleResponse<LoginResponse>(response)
}
