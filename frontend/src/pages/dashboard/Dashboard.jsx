import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Package, LogOut } from 'lucide-react'
import { useAuth } from '../../contexts/AuthContext'

export default function Dashboard() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const handleLogout = async () => {
    setSubmitting(true)
    setError('')

    try {
      await logout()
      navigate('/login', { replace: true })
    } catch {
      setError('Unable to sign out. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <main className="min-h-screen bg-gray-100">
      <header className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Package className="text-blue-600" />
          <h1 className="text-xl font-bold">StockFlow</h1>
        </div>

        <button
          onClick={handleLogout}
          disabled={submitting}
          className="flex items-center gap-2 text-sm text-gray-600 hover:text-red-600 disabled:opacity-50"
        >
          <LogOut size={18} />
          {submitting ? 'Signing out...' : 'Sign out'}
        </button>
      </header>

      <section className="max-w-5xl mx-auto p-6">
        {error && <p role="alert" className="text-red-600 mb-4">{error}</p>}

        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h2 className="text-2xl font-bold">
            Welcome, {user.name}
          </h2>

          <p className="text-gray-500 mt-2">
            You have successfully signed in.
          </p>

          <div className="mt-6 space-y-3 text-sm">
            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>Role:</strong> {user.role}</p>
            <p>
              <strong>Status:</strong>{' '}
              <span className="text-green-600">
                {user.is_active ? 'Active' : 'Inactive'}
              </span>
            </p>
          </div>
        </div>
      </section>
    </main>
  )
}
