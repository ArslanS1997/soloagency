import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Video } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function LandingPage() {
  const [isConnecting, setIsConnecting] = useState(false)
  const [checking, setChecking] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    const checkAuth = async () => {
      try {
        // First check identity login status
        const loginRes = await fetch('/auth/google/status')
        const loginData = await loginRes.json()
        if (loginData?.logged_in) {
          // If logged in, also check calendar connect
          const calRes = await fetch('/auth/google/status')
          const calData = await calRes.json()
          if (calData?.authenticated) {
            navigate('/meetings', { replace: true })
            return
          }
        }
      } catch {}
      setChecking(false)
    }
    checkAuth()
  }, [navigate])

  const connectToGoogle = async () => {
    try {
      setIsConnecting(true)
      const response = await fetch('/auth/google')
      const data = await response.json()
      if (data.authorization_url) {
        window.open(data.authorization_url, '_blank', 'width=500,height=600')
      }
    } catch (e) {
      // noop minimal handling
    } finally {
      setIsConnecting(false)
    }
  }

  if (checking) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-sm text-muted-foreground">Checking Google connection…</div>
      </div>
    )
  }

  return (
    <div className="flex items-center justify-center h-full">
      <div className="max-w-xl w-full px-6 py-12 text-center">
        <h1 className="text-3xl font-semibold text-foreground">Solo Agency Tools</h1>
        <p className="mt-3 text-muted-foreground">Sign in to continue.</p>

        <div className="mt-8 flex items-center justify-center gap-3">
          <Button onClick={connectToGoogle} disabled={isConnecting}>
            <Video className="w-4 h-4 mr-2" />
            {isConnecting ? 'Connecting…' : 'Sign in with Google'}
          </Button>
        </div>
      </div>
    </div>
  )
}


