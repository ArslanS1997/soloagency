import { useState } from 'react'
import { FileText, Plus, Search, Filter } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

// Mock data for demonstration
const mockNotes = [
  { id: '1', title: 'Meeting Notes - Client Onboarding', content: 'Discussed project requirements and timeline. Client wants to focus on mobile-first design and needs the project completed by end of Q1. Key requirements include: responsive design, user authentication, payment integration, and admin dashboard.', tags: ['client', 'onboarding'], date: '2024-01-14' },
  { id: '2', title: 'Project Ideas', content: 'New feature ideas for the dashboard: dark mode toggle, export functionality, real-time notifications, advanced filtering options, and integration with third-party tools like Slack and Google Calendar.', tags: ['ideas', 'features'], date: '2024-01-13' },
  { id: '3', title: 'Marketing Strategy', content: 'Social media campaign planning: Focus on LinkedIn and Twitter for B2B outreach. Create content calendar with weekly posts about agency insights, case studies, and industry trends. Budget allocation needed for paid ads.', tags: ['marketing', 'strategy'], date: '2024-01-12' },
  { id: '4', title: 'Technical Research', content: 'Research on new technologies: React 18 features, Next.js 14 improvements, AI integration possibilities with OpenAI API, and modern deployment strategies with Vercel and AWS.', tags: ['tech', 'research'], date: '2024-01-11' },
  { id: '5', title: 'Client Feedback', content: 'Feedback from recent project delivery: Client very satisfied with the final product. Mentioned excellent communication throughout the project. Requested ongoing maintenance contract and referred two new potential clients.', tags: ['feedback', 'client'], date: '2024-01-10' }
]

export default function NotesPage() {
  const [searchTerm, setSearchTerm] = useState('')

  const filteredNotes = mockNotes.filter(note =>
    note.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    note.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
    note.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
  )

  return (
    <div className="flex flex-col h-full bg-background">
      {/* Header */}
      <div className="border-b border-border px-6 py-4 bg-primary text-primary-foreground">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold flex items-center">
              <FileText className="w-6 h-6 mr-2" />
              Note Taker
            </h1>
            <p className="text-sm text-primary-foreground/80">
              Capture and organize your thoughts
            </p>
          </div>
          <Button variant="secondary">
            <Plus className="w-4 h-4 mr-2" />
            New Note
          </Button>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="border-b border-border px-6 py-4 bg-white">
        <div className="flex items-center space-x-3">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <Input
              placeholder="Search notes..."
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
        <div className="space-y-4">
          {filteredNotes.map((note) => (
            <Card key={note.id} className="shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-4 flex-1">
                    <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center flex-shrink-0">
                      <FileText className="w-6 h-6 text-primary-foreground" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg mb-2">{note.title}</h3>
                      <p className="text-sm text-muted-foreground mb-3 line-clamp-3">
                        {note.content}
                      </p>
                      <div className="flex items-center space-x-2">
                        {note.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2 py-1 text-xs bg-secondary text-secondary-foreground rounded-md"
                          >
                            {tag}
                          </span>
                        ))}
                        <span className="text-xs text-muted-foreground">
                          {note.date}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <Button variant="outline" size="sm">
                      Edit
                    </Button>
                    <Button variant="outline" size="sm">
                      Delete
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
