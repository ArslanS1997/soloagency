import { useState } from 'react'
import { Users, Plus, Search, Filter } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

// Mock data for demonstration
const mockLeads = [
  { id: '1', name: 'Acme Corporation', email: 'contact@acme.com', phone: '+1 (555) 123-4567', status: 'new', source: 'Website', value: '$5,000', company: 'Acme Corp', notes: 'Interested in full website redesign' },
  { id: '2', name: 'Tech Startup Inc', email: 'hello@techstartup.com', phone: '+1 (555) 987-6543', status: 'contacted', source: 'Referral', value: '$12,000', company: 'Tech Startup', notes: 'Need mobile app development' },
  { id: '3', name: 'Local Business LLC', email: 'info@localbiz.com', phone: '+1 (555) 456-7890', status: 'qualified', source: 'LinkedIn', value: '$3,000', company: 'Local Business', notes: 'Small business website with e-commerce' },
  { id: '4', name: 'Enterprise Solutions', email: 'procurement@enterprise.com', phone: '+1 (555) 321-0987', status: 'new', source: 'Cold Email', value: '$25,000', company: 'Enterprise Co', notes: 'Large scale web application project' },
  { id: '5', name: 'Creative Agency', email: 'projects@creative.com', phone: '+1 (555) 654-3210', status: 'contacted', source: 'Networking', value: '$8,000', company: 'Creative Agency', notes: 'Portfolio website and branding' }
]

export default function LeadsPage() {
  const [searchTerm, setSearchTerm] = useState('')

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'new': return 'bg-primary'
      case 'contacted': return 'bg-primary'
      case 'qualified': return 'bg-primary'
      case 'converted': return 'bg-primary'
      default: return 'bg-muted-foreground'
    }
  }

  const getStatusBadgeColor = (status: string) => {
    switch (status) {
      case 'new': return 'bg-primary/10 text-primary'
      case 'contacted': return 'bg-primary/20 text-primary'
      case 'qualified': return 'bg-primary/30 text-primary'
      case 'converted': return 'bg-primary/40 text-primary'
      default: return 'bg-muted text-muted-foreground'
    }
  }

  const filteredLeads = mockLeads.filter(lead =>
    lead.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    lead.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    lead.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
    lead.source.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const statusCounts = {
    new: mockLeads.filter(lead => lead.status === 'new').length,
    contacted: mockLeads.filter(lead => lead.status === 'contacted').length,
    qualified: mockLeads.filter(lead => lead.status === 'qualified').length,
    converted: mockLeads.filter(lead => lead.status === 'converted').length,
  }

  return (
    <div className="flex flex-col h-full bg-background">
      {/* Header */}
      <div className="border-b border-border px-6 py-4 bg-primary text-primary-foreground">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold flex items-center">
              <Users className="w-6 h-6 mr-2" />
              Lead Tracker
            </h1>
            <p className="text-sm text-primary-foreground/80">
              Track and convert potential clients
            </p>
          </div>
          <Button variant="secondary">
            <Plus className="w-4 h-4 mr-2" />
            New Lead
          </Button>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="border-b border-border px-6 py-4 bg-white">
        <div className="flex items-center space-x-3">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <Input
              placeholder="Search leads..."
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

      {/* Status Overview */}
      <div className="px-6 py-4 bg-white border-b border-border">
        <div className="grid grid-cols-4 gap-4">
          <div className="text-center p-3 bg-secondary rounded-lg">
            <div className="text-2xl font-bold text-primary">{statusCounts.new}</div>
            <div className="text-sm text-muted-foreground">New</div>
          </div>
          <div className="text-center p-3 bg-secondary rounded-lg">
            <div className="text-2xl font-bold text-primary">{statusCounts.contacted}</div>
            <div className="text-sm text-muted-foreground">Contacted</div>
          </div>
          <div className="text-center p-3 bg-secondary rounded-lg">
            <div className="text-2xl font-bold text-primary">{statusCounts.qualified}</div>
            <div className="text-sm text-muted-foreground">Qualified</div>
          </div>
          <div className="text-center p-3 bg-secondary rounded-lg">
            <div className="text-2xl font-bold text-primary">{statusCounts.converted}</div>
            <div className="text-sm text-muted-foreground">Converted</div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 p-6 overflow-y-auto">
        <div className="space-y-4">
          {filteredLeads.map((lead) => (
            <Card key={lead.id} className="shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
                      <Users className="w-6 h-6 text-primary-foreground" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg">{lead.name}</h3>
                      <p className="text-sm text-muted-foreground">{lead.email}</p>
                      <p className="text-sm text-muted-foreground">{lead.phone}</p>
                      <p className="text-sm text-muted-foreground mt-1">
                        {lead.source} • {lead.value}
                      </p>
                      {lead.notes && (
                        <p className="text-xs text-muted-foreground mt-1 italic">
                          {lead.notes}
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="flex items-center space-x-2">
                      <div className={`w-3 h-3 rounded-full ${getStatusColor(lead.status)}`}></div>
                      <span className={`text-sm px-2 py-1 rounded-md capitalize ${getStatusBadgeColor(lead.status)}`}>
                        {lead.status}
                      </span>
                    </div>
                    <div className="flex space-x-2">
                      <Button variant="outline" size="sm">
                        Edit
                      </Button>
                      <Button variant="outline" size="sm">
                        Convert
                      </Button>
                    </div>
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
