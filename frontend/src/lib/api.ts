// Centralized API client for the frontend
// Reads backend base URL from Vite env: VITE_BACKEND_URL

type HttpMethod = 'GET' | 'POST' | 'PUT' | 'DELETE'

const envBackendUrl = (import.meta as any)?.env?.VITE_BACKEND_URL as string | undefined

function deriveBackendUrl(): string {
  if (envBackendUrl && typeof envBackendUrl === 'string' && envBackendUrl.trim().length > 0) {
    return envBackendUrl.replace(/\/$/, '')
  }
  // Fallback to same-origin; if you rely on Vite proxy during dev, you can keep relative paths.
  return ''
}

export const BACKEND_URL = deriveBackendUrl()

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const url = BACKEND_URL ? `${BACKEND_URL}${path}` : path
  const res = await fetch(url, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  })
  if (!res.ok) {
    const text = await res.text().catch(() => '')
    throw new Error(`HTTP ${res.status} ${res.statusText}${text ? `: ${text}` : ''}`)
  }
  // Prefer JSON, fallback to empty as any
  try {
    return (await res.json()) as T
  } catch {
    return undefined as unknown as T
  }
}

function get<T>(path: string): Promise<T> {
  return request<T>(path, { method: 'GET' })
}

function post<T>(path: string, body?: unknown): Promise<T> {
  return request<T>(path, { method: 'POST', body: body ? JSON.stringify(body) : undefined })
}

function put<T>(path: string, body?: unknown): Promise<T> {
  return request<T>(path, { method: 'PUT', body: body ? JSON.stringify(body) : undefined })
}

function del<T>(path: string): Promise<T> {
  return request<T>(path, { method: 'DELETE' })
}

// Auth (Google Calendar connect only)
export const authApi = {
  getGoogleAuthUrl: () => get<{ authorization_url: string; state: string }>(`/auth/google`),
  getGoogleStatus: () => get<{ authenticated: boolean }>(`/auth/google/status`),
}

// Chat
export const chatApi = {
  send: (message: string) => post<{ response: string; timestamp: string }>(`/api/chat`, { message }),
  history: (userId?: string) => get<{ messages: unknown[]; message: string }>(
    userId ? `/api/chat/history?user_id=${encodeURIComponent(userId)}` : `/api/chat/history`
  ),
}

// Meetings
export interface CreateMeetingDTO {
  title: string
  date: string
  time: string
  attendees: string[]
  description?: string
}

export const meetingsApi = {
  list: (params?: { user_id?: string; days_ahead?: number }) => {
    const q: string[] = []
    if (params?.user_id) q.push(`user_id=${encodeURIComponent(params.user_id)}`)
    if (typeof params?.days_ahead === 'number') q.push(`days_ahead=${params.days_ahead}`)
    const query = q.length ? `?${q.join('&')}` : ''
    return get<{ meetings: unknown[]; total?: number; message?: string }>(`/api/meetings${query}`)
  },
  create: (payload: CreateMeetingDTO) => post<{ message: string; meeting_id: string }>(`/api/meetings`, payload),
  get: (meetingId: string) => get<{ meeting: unknown; message?: string }>(`/api/meetings/${encodeURIComponent(meetingId)}`),
  update: (meetingId: string, payload: Partial<CreateMeetingDTO>) =>
    put<{ message: string }>(`/api/meetings/${encodeURIComponent(meetingId)}`, payload),
  remove: (meetingId: string) => del<{ message: string }>(`/api/meetings/${encodeURIComponent(meetingId)}`),
  availability: (date: string) => get<{ available_slots: unknown[]; message?: string }>(`/api/meetings/availability/${encodeURIComponent(date)}`),
}

// Notes
export interface CreateNoteDTO {
  title: string
  content: string
  tags?: string[]
}

export const notesApi = {
  list: () => get<{ notes: unknown[]; message?: string }>(`/api/notes`),
  create: (payload: CreateNoteDTO) => post<{ message: string; note_id: string }>(`/api/notes`, payload),
  get: (noteId: string) => get<{ note: unknown; message?: string }>(`/api/notes/${encodeURIComponent(noteId)}`),
  update: (noteId: string, payload: Partial<CreateNoteDTO>) => put<{ message: string }>(`/api/notes/${encodeURIComponent(noteId)}`, payload),
  remove: (noteId: string) => del<{ message: string }>(`/api/notes/${encodeURIComponent(noteId)}`),
  search: (query: string) => get<{ notes: unknown[]; message?: string }>(`/api/notes/search?query=${encodeURIComponent(query)}`),
}

// Leads
export interface CreateLeadDTO {
  name: string
  email: string
  phone?: string
  company?: string
  status?: string
  source?: string
  notes?: string
}

export const leadsApi = {
  list: () => get<{ leads: unknown[]; message?: string }>(`/api/leads`),
  create: (payload: CreateLeadDTO) => post<{ message: string; lead_id: string }>(`/api/leads`, payload),
  get: (leadId: string) => get<{ lead: unknown; message?: string }>(`/api/leads/${encodeURIComponent(leadId)}`),
  update: (leadId: string, payload: Partial<CreateLeadDTO>) => put<{ message: string }>(`/api/leads/${encodeURIComponent(leadId)}`, payload),
  remove: (leadId: string) => del<{ message: string }>(`/api/leads/${encodeURIComponent(leadId)}`),
  byStatus: (status: string) => get<{ leads: unknown[]; message?: string }>(`/api/leads/status/${encodeURIComponent(status)}`),
  convert: (leadId: string) => post<{ message: string }>(`/api/leads/${encodeURIComponent(leadId)}/convert`),
}

export const api = {
  auth: authApi,
  chat: chatApi,
  meetings: meetingsApi,
  notes: notesApi,
  leads: leadsApi,
}


