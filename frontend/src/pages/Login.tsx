import { FormEvent, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import AuthLayout from '../components/AuthLayout'
import Button from '../components/Button'
import Input from '../components/Input'
import { loginUser } from '../services/authService'
import { useAuth } from '../hooks/useAuth'
import { required } from '../utils/validators'

function Login() {
  const navigate = useNavigate()
  const { login } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError(null)

    if (!required(email) || !required(password)) {
      setError('Please enter your email and password.')
      return
    }

    try {
      setIsLoading(true)
      const response = await loginUser({ email, password })
      if (!response?.token || !response?.role) {
        throw new Error('Missing role or token from server response.')
      }

      login(response.token, response.role)
      const targetPath = `/dashboard/${response.role.toLowerCase()}`
      navigate(targetPath, { replace: true })
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Unable to sign in. Try again.'
      setError(message)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <AuthLayout
      title="Precision access for every portfolio."
      subtitle="Secure sign-in for residential teams, agents, and administrators."
      footer={
        <span>
          New to Meridian?{' '}
          <Link className="font-semibold text-slate-900 hover:text-slate-700" to="/register">
            Create an account
          </Link>
        </span>
      }
    >
      <form className="space-y-5" onSubmit={handleSubmit}>
        {error ? (
          <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
            {error}
          </div>
        ) : null}
        <Input
          label="Email"
          type="email"
          name="email"
          placeholder="you@agency.com"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          autoComplete="email"
          required
        />
        <Input
          label="Password"
          type={showPassword ? 'text' : 'password'}
          name="password"
          placeholder="Enter your password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          autoComplete="current-password"
          required
          rightElement={
            <button
              type="button"
              className="text-xs font-semibold uppercase tracking-wide text-slate-500 hover:text-slate-800"
              onMouseDown={(event) => {
                event.preventDefault()
                setShowPassword(true)
              }}
              onMouseUp={() => setShowPassword(false)}
              onMouseLeave={() => setShowPassword(false)}
              onTouchStart={() => setShowPassword(true)}
              onTouchEnd={() => setShowPassword(false)}
              aria-label="Hold to reveal password"
            >
              Hold
            </button>
          }
        />
        <Button type="submit" isLoading={isLoading}>
          Sign in
        </Button>
      </form>
    </AuthLayout>
  )
}

export default Login
