import { useEffect, useState } from 'react'
import { Navigate } from 'react-router-dom'

export default function ProtectedRoute({ children }: { children: JSX.Element }) {
  const [loading, setLoading] = useState(true)
  const [loggedIn, setLoggedIn] = useState(false)

  useEffect(() => {
    const check = async () => {
      try {
        const res = await fetch('/auth/google/status')
        const data = await res.json()
        setLoggedIn(Boolean(data?.logged_in))
      } catch {
        setLoggedIn(false)
      } finally {
        setLoading(false)
      }
    }
    check()
  }, [])

  if (loading) {
    return <div className="p-6 text-sm text-muted-foreground">Checking access…</div>
  }

  if (!loggedIn) {
    return <Navigate to="/" replace />
  }

  return children
}


