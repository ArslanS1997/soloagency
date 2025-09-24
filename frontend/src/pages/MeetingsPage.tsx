import { useState, useEffect } from 'react'
import { Calendar, Plus, Search, Filter, ExternalLink, Video, RefreshCw } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

interface Meeting {
  id: string
  title: string
  description?: string
  date: string
  time: string
  end_time?: string
  attendees: string[]
  location?: string
  meet_link?: string
  google_event_id?: string
  html_link?: string
  source?: string
}

export default function MeetingsPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [meetings, setMeetings] = useState<Meeting[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const checkAuthStatus = async () => {
    try {
      const response = await fetch('/auth/google/status')
      const data = await response.json()
      setIsAuthenticated(data.authenticated)
    } catch (err) {
      console.error('Failed to check auth status:', err)
    }
  }

  const fetchMeetings = async () => {
    setIsLoading(true)
    setError(null)
    try {
      const response = await fetch('/api/meetings')
      const data = await response.json()
      
      if (response.ok) {
        setMeetings(data.meetings || [])
      } else {
        setError(data.message || 'Failed to fetch meetings')
      }
    } catch (err) {
      setError('Failed to connect to server')
      console.error('Failed to fetch meetings:', err)
    } finally {
      setIsLoading(false)
    }
  }

  const connectToGoogle = async () => {
    try {
      const response = await fetch('/auth/google')
      const data = await response.json()
      
      if (data.authorization_url) {
        // Open Google OAuth in new window
        window.open(data.authorization_url, '_blank', 'width=500,height=600')
        
        // Check auth status periodically
        const checkInterval = setInterval(async () => {
          await checkAuthStatus()
          if (isAuthenticated) {
            clearInterval(checkInterval)
            fetchMeetings()
          }
        }, 2000)
        
        // Clear interval after 2 minutes
        setTimeout(() => clearInterval(checkInterval), 120000)
      }
    } catch (err) {
      setError('Failed to initiate Google authentication')
      console.error('Failed to connect to Google:', err)
    }
  }

  useEffect(() => {
    checkAuthStatus()
  }, [])

  useEffect(() => {
    if (isAuthenticated) {
      fetchMeetings()
    }
  }, [isAuthenticated])

  const filteredMeetings = meetings.filter(meeting =>
    meeting.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    meeting.attendees.some(attendee => attendee.toLowerCase().includes(searchTerm.toLowerCase())) ||
    (meeting.description && meeting.description.toLowerCase().includes(searchTerm.toLowerCase()))
  )

  return (
    <div className="flex flex-col h-full bg-background">
      {/* Header */}
      <div className="border-b border-border px-6 py-4 bg-primary text-primary-foreground">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold flex items-center">
              <Calendar className="w-6 h-6 mr-2" />
              Meeting Scheduler
            </h1>
            <p className="text-sm text-primary-foreground/80">
              {isAuthenticated 
                ? `Connected to Google Calendar • ${meetings.length} meetings`
                : "Connect to Google Calendar to view your meetings"
              }
            </p>
          </div>
          <div className="flex items-center space-x-2">
            {isAuthenticated ? (
              <Button variant="secondary" onClick={fetchMeetings} disabled={isLoading}>
                <RefreshCw className={`w-4 h-4 mr-2 ${isLoading ? 'animate-spin' : ''}`} />
                Refresh
              </Button>
            ) : (
              <Button variant="secondary" onClick={connectToGoogle}>
                <Video className="w-4 h-4 mr-2" />
                Connect Google
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="border-b border-border px-6 py-4 bg-white">
        <div className="flex items-center space-x-3">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <Input
              placeholder="Search meetings..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <Button variant="outline" size="icon">
            <Filter className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 p-6 overflow-y-auto">
        {error && (
          <Card className="mb-4 border-destructive">
            <CardContent className="p-4">
              <p className="text-destructive text-sm">{error}</p>
            </CardContent>
          </Card>
        )}

        {isLoading ? (
          <div className="flex items-center justify-center h-64">
            <div className="flex items-center space-x-2">
              <RefreshCw className="w-6 h-6 animate-spin text-primary" />
              <p className="text-muted-foreground">Loading meetings...</p>
            </div>
          </div>
        ) : !isAuthenticated ? (
          <div className="flex flex-col items-center justify-center h-64 space-y-4">
            <Video className="w-16 h-16 text-muted-foreground" />
            <div className="text-center">
              <h3 className="text-lg font-semibold mb-2">Connect to Google Calendar</h3>
              <p className="text-muted-foreground mb-4">
                Connect your Google account to automatically sync your meetings and Google Meet links.
              </p>
              <Button onClick={connectToGoogle}>
                <Video className="w-4 h-4 mr-2" />
                Connect Google Calendar
              </Button>
            </div>
          </div>
        ) : filteredMeetings.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-64 space-y-4">
            <Calendar className="w-16 h-16 text-muted-foreground" />
            <div className="text-center">
              <h3 className="text-lg font-semibold mb-2">No meetings found</h3>
              <p className="text-muted-foreground">
                {searchTerm ? 'No meetings match your search.' : 'You have no upcoming meetings.'}
              </p>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredMeetings.map((meeting) => (
              <Card key={meeting.id} className="shadow-sm hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start space-x-4 flex-1">
                      <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center flex-shrink-0">
                        {meeting.meet_link ? (
                          <Video className="w-6 h-6 text-primary-foreground" />
                        ) : (
                          <Calendar className="w-6 h-6 text-primary-foreground" />
                        )}
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-lg mb-1">{meeting.title}</h3>
                        <div className="space-y-1 mb-3">
                          <p className="text-sm text-muted-foreground">
                            {meeting.date} • {meeting.time}
                            {meeting.end_time && meeting.end_time !== meeting.time && ` - ${meeting.end_time}`}
                          </p>
                          {meeting.attendees.length > 0 && (
                            <p className="text-sm text-muted-foreground">
                              Attendees: {meeting.attendees.slice(0, 3).join(', ')}
                              {meeting.attendees.length > 3 && ` +${meeting.attendees.length - 3} more`}
                            </p>
                          )}
                          {meeting.location && (
                            <p className="text-sm text-muted-foreground">
                              Location: {meeting.location}
                            </p>
                          )}
                          {meeting.description && (
                            <p className="text-sm text-muted-foreground line-clamp-2">
                              {meeting.description}
                            </p>
                          )}
                        </div>
                        <div className="flex items-center space-x-2">
                          {meeting.meet_link && (
                            <Button 
                              size="sm" 
                              onClick={() => window.open(meeting.meet_link, '_blank')}
                              className="bg-primary hover:bg-primary/90"
                            >
                              <Video className="w-4 h-4 mr-2" />
                              Join Meet
                            </Button>
                          )}
                          {meeting.html_link && (
                            <Button 
                              variant="outline" 
                              size="sm"
                              onClick={() => window.open(meeting.html_link, '_blank')}
                            >
                              <ExternalLink className="w-4 h-4 mr-2" />
                              View in Calendar
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
