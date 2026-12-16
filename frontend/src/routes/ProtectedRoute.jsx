import { Navigate, Outlet } from 'react-router-dom'
import { LoaderCircle } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'

export default function ProtectedRoute({ allowedRoles = [] }) {
  const { user, loading } = useAuth()

  if (loading) {
    return (
      <div className="min-h-screen grid place-items-center">
        <LoaderCircle size={32} className="animate-spin text-blue-600" />
      </div>
    )
  }

  if (!user) {
    return <Navigate to="/login" replace />
  }

  if (
    !user.is_active ||
    (allowedRoles.length > 0 && !allowedRoles.includes(user.role))
  ) {
    return (
      <div className="min-h-screen grid place-items-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold">403</h1>
          <p className="mt-2 text-gray-600">Access denied.</p>
        </div>
      </div>
    )
  }

  return <Outlet />
}
