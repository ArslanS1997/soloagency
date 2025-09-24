# Agency Tools - Solo Agency Management App

A comprehensive web application built for solo agency makers with React frontend and FastAPI backend, featuring AI-powered chat interface and management tools for meetings, notes, and leads.

## Features

### Core Functionalities
- **Meeting Scheduler**: Organize and manage client meetings with calendar integration
- **Note Taker**: Capture and organize important notes with tagging system
- **Lead Tracker**: Track and manage potential clients through the sales pipeline
- **AI Chat Interface**: Interact with all features through natural language chat

### Design
- **Minimal Design**: Clean, distraction-free interface
- **Dark Theme**: Black and dark blue color scheme using shadcn/ui
- **Responsive**: Works seamlessly across desktop and mobile devices

## Tech Stack

### Frontend
- **React 18** with TypeScript
- **Vite** for fast development and building
- **shadcn/ui** for beautiful, accessible UI components
- **Tailwind CSS** for styling
- **React Router** for navigation
- **Lucide React** for icons

### Backend
- **FastAPI** for high-performance API
- **Python 3.8+**
- **Pydantic** for data validation
- **Uvicorn** for ASGI server

## Getting Started

### Prerequisites
- Node.js 18+ and npm/yarn
- Python 3.8+
- pip

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd agency_tools
   ```

2. **Backend Setup**
   ```bash
   # Create backend/.env
   #   GOOGLE_CLIENT_ID=...
   #   GOOGLE_CLIENT_SECRET=...
   #   GOOGLE_LOGIN_REDIRECT_URI=http://localhost:8000/auth/login/callback
   #   GOOGLE_CAL_REDIRECT_URI=http://localhost:8000/auth/google/callback

   pip install -r requirements.txt
   python backend/app.py
   ```
   The API will be available at `http://localhost:8000`

3. **Frontend Setup**
   ```bash
   # Create .env for frontend
   #   VITE_API_URL=http://localhost:8000

   npm install
   npm run dev
   ```
   The frontend will be available at `http://localhost:5173`

### Development Scripts

**Frontend:**
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

**Backend:**
- `python app.py` - Start FastAPI server with hot reload
- `uvicorn app:app --reload` - Alternative way to start server

## Project Structure

```
agency_tools/
├── app.py                 # FastAPI backend application
├── requirements.txt       # Python dependencies
├── package.json          # Node.js dependencies
├── src/                  # React frontend source
│   ├── components/       # Reusable UI components
│   │   ├── ui/          # shadcn/ui components
│   │   └── layout/      # Layout components
│   ├── pages/           # Page components
│   │   ├── ChatPage.tsx # AI chat interface
│   │   └── DashboardPage.tsx # Management dashboard
│   ├── lib/             # Utility functions
│   ├── App.tsx          # Main App component
│   └── main.tsx         # Entry point
├── public/              # Static assets
└── README.md           # Project documentation
```

## API Endpoints

### Chat Interface
- `POST /api/chat` - Send chat message
- `GET /api/chat/history` - Get chat history

### Meeting Scheduler
- `GET /api/meetings` - Get all meetings
- `POST /api/meetings` - Create new meeting
- `GET /api/meetings/{id}` - Get specific meeting
- `PUT /api/meetings/{id}` - Update meeting
- `DELETE /api/meetings/{id}` - Delete meeting
- `GET /api/meetings/availability/{date}` - Check availability

### Note Taker
- `GET /api/notes` - Get all notes
- `POST /api/notes` - Create new note
- `GET /api/notes/{id}` - Get specific note
- `PUT /api/notes/{id}` - Update note
- `DELETE /api/notes/{id}` - Delete note
- `GET /api/notes/search` - Search notes

### Lead Tracker
- `GET /api/leads` - Get all leads
- `POST /api/leads` - Create new lead
- `GET /api/leads/{id}` - Get specific lead
- `PUT /api/leads/{id}` - Update lead
- `DELETE /api/leads/{id}` - Delete lead
- `GET /api/leads/status/{status}` - Get leads by status
- `POST /api/leads/{id}/convert` - Convert lead to customer

### Integrations
- `POST /api/integrations/webhook` - Handle external webhooks
- `GET /api/integrations/sources` - Get lead sources

## Usage

### Chat Interface
1. Navigate to the Chat page (default route)
2. Type natural language commands like:
   - "Schedule a meeting with John tomorrow at 2 PM"
   - "Create a note about the client call"
   - "Show me all leads from this week"
3. The AI will process your request and perform actions

### Dashboard
1. Navigate to the Dashboard page
2. Use tabs to switch between:
   - **Overview**: Quick stats and recent items
   - **Meetings**: Manage scheduled meetings
   - **Notes**: Create and organize notes
   - **Leads**: Track potential clients

## Current Status

### ✅ Completed
- FastAPI backend with all route structures
- React frontend with shadcn/ui setup
- Chat interface with message handling
- Dashboard with tabbed interface
- Responsive design with dark theme
- Navigation and routing

### 🚧 To Be Implemented
- Database integration (SQLite/PostgreSQL)
- AI chat functionality (OpenAI/local LLM integration)
- Authentication and user management
- Real-time notifications
- Calendar integration
- Email/SMS notifications
- Data persistence
- API integrations for lead capture
- Advanced search and filtering
- Export/import functionality

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.
