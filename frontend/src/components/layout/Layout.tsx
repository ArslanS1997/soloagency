import { Link, useLocation } from 'react-router-dom'
import { MessageSquare, Calendar, FileText, Users } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'

interface LayoutProps {
  children: React.ReactNode
}

export default function Layout({ children }: LayoutProps) {
  const location = useLocation()

  const navigation = [
    {
      name: 'Chat',
      href: '/chat',
      icon: MessageSquare,
      current: location.pathname === '/chat'
    },
    {
      name: 'Meetings',
      href: '/meetings',
      icon: Calendar,
      current: location.pathname === '/meetings'
    },
    {
      name: 'Notes',
      href: '/notes',
      icon: FileText,
      current: location.pathname === '/notes'
    },
    {
      name: 'Leads',
      href: '/leads',
      icon: Users,
      current: location.pathname === '/leads'
    }
  ]

  return (
    <div className="flex h-screen bg-background">
      {/* Sidebar */}
      <div className="flex flex-col w-64 bg-card border-r border-border shadow-sm">
        <div className="flex items-center h-16 px-6 border-b border-border bg-primary">
          <h1 className="text-xl font-semibold text-primary-foreground">Agency Tools</h1>
        </div>
        
        <nav className="flex-1 px-4 py-6 space-y-2">
          {navigation.map((item) => {
            const Icon = item.icon
            return (
              <Button
                key={item.name}
                variant={item.current ? "secondary" : "ghost"}
                asChild
                className="w-full justify-start"
              >
                <Link to={item.href}>
                  <Icon className="w-4 h-4 mr-3" />
                  {item.name}
                </Link>
              </Button>
            )
          })}
        </nav>
        
        <div className="p-4 border-t border-border">
          <p className="text-xs text-muted-foreground">
            Solo Agency Tools v1.0
          </p>
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <main className="flex-1 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  )
}
