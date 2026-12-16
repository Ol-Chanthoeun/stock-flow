import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { Package, Eye, EyeOff, LoaderCircle, AlertCircle } from 'lucide-react'
import { useAuth } from '../../contexts/AuthContext'

export default function Login() {
  const navigate = useNavigate()
  const { login, user, loading } = useAuth()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    setSubmitting(true)

    try {
      await login(email, password)
      navigate('/dashboard', { replace: true })
    } catch (err) {
      const status = err.response?.status

      if (status === 429) {
        setError('Too many attempts. Please try again later.')
      } else if (status === 419) {
        setError('Session expired. Please try again.')
      } else {
        setError(err.response?.data?.message || 'Unable to sign in.')
      }
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen grid place-items-center">
        <LoaderCircle className="animate-spin text-blue-600" />
      </div>
    )
  }

  if (user) {
    return <Navigate to="/dashboard" replace />
  }

  return (
    <main className="min-h-screen bg-gray-100 flex flex-col items-center justify-center px-4 py-10">
      <div className="flex items-center gap-3 mb-8">
        <div className="bg-blue-600 text-white p-3 rounded-lg">
          <Package size={26} />
        </div>
        <h1 className="text-2xl font-bold">StockFlow</h1>
      </div>

      <section className="w-full max-w-md bg-white border border-gray-200 rounded-lg p-8">
        <h2 className="text-2xl font-bold">Welcome back</h2>
        <p className="text-sm text-gray-500 mt-2 mb-6">
          Sign in to manage your store.
        </p>

        {error && (
          <div role="alert" className="flex gap-2 bg-red-50 border border-red-200 text-red-700 rounded-md p-3 mb-5 text-sm">
            <AlertCircle size={18} className="shrink-0" />
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label htmlFor="email" className="block text-sm font-medium mb-2">
              Email address
            </label>
            <input
              id="email"
              type="email"
              autoComplete="username"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
              className="w-full border border-gray-300 rounded-md px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium mb-2">
              Password
            </label>

            <div className="relative">
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="Enter your password"
                required
                className="w-full border border-gray-300 rounded-md px-4 py-3 pr-12 text-sm outline-none focus:ring-2 focus:ring-blue-500"
              />

              <button
                type="button"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
              >
                {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 rounded-md flex items-center justify-center gap-2 disabled:opacity-60"
          >
            {submitting && <LoaderCircle size={18} className="animate-spin" />}
            {submitting ? 'Signing in...' : 'Sign in'}
          </button>
        </form>

        <div className="border-t border-gray-200 mt-6 pt-5">
          <p className="text-xs text-center text-gray-500">
            Contact your administrator for account access.
          </p>
        </div>
      </section>

      <p className="mt-6 text-xs text-gray-500">
        StockFlow - POS & Inventory Management
      </p>
    </main>
  )
}
