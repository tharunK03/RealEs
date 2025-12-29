import { FormEvent, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import AuthLayout from '../components/AuthLayout'
import Button from '../components/Button'
import Input from '../components/Input'
import { registerUser } from '../services/authService'
import { isValidEmail, required } from '../utils/validators'

interface FormErrors {
  fullName?: string
  email?: string
  password?: string
  form?: string
}

function Register() {
  const navigate = useNavigate()
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [errors, setErrors] = useState<FormErrors>({})
  const [isLoading, setIsLoading] = useState(false)
  const [success, setSuccess] = useState<string | null>(null)

  const validate = () => {
    const nextErrors: FormErrors = {}

    if (!required(fullName)) {
      nextErrors.fullName = 'Full name is required.'
    }

    if (!required(email)) {
      nextErrors.email = 'Email is required.'
    } else if (!isValidEmail(email)) {
      nextErrors.email = 'Enter a valid email address.'
    }

    if (!required(password)) {
      nextErrors.password = 'Password is required.'
    }

    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSuccess(null)

    if (!validate()) {
      return
    }

    try {
      setIsLoading(true)
      setErrors({})
      await registerUser({ fullName, email, password })
      setSuccess('Account created. You can sign in now.')
      setTimeout(() => navigate('/login'), 1200)
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Unable to register. Try again.'
      setErrors({ form: message })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <AuthLayout
      title="Elevate every listing with confident workflows."
      subtitle="Create an account to access analytics, listings, and secure approvals."
      footer={
        <span>
          Already have access?{' '}
          <Link className="font-semibold text-slate-900 hover:text-slate-700" to="/login">
            Sign in
          </Link>
        </span>
      }
    >
      <form className="space-y-5" onSubmit={handleSubmit}>
        {errors.form ? (
          <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
            {errors.form}
          </div>
        ) : null}
        {success ? (
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
            {success}
          </div>
        ) : null}
        <Input
          label="Full Name"
          type="text"
          name="fullName"
          placeholder="Jordan Lee"
          value={fullName}
          onChange={(event) => setFullName(event.target.value)}
          error={errors.fullName}
          required
        />
        <Input
          label="Email"
          type="email"
          name="email"
          placeholder="you@agency.com"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          error={errors.email}
          autoComplete="email"
          required
        />
        <Input
          label="Password"
          type={showPassword ? 'text' : 'password'}
          name="password"
          placeholder="Create a secure password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          error={errors.password}
          autoComplete="new-password"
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
          Create account
        </Button>
      </form>
    </AuthLayout>
  )
}

export default Register
