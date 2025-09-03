import { useAuthStore } from './store'
import type {
  Show,
  LoginResponse,
  LoginRequest,
  AddShowRequest,
  UpdateShowRequest,
  WatchShowRequest
} from './types'

const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL || 'https://tv-api-objt.onrender.com'

class ApiClientError extends Error {
  constructor(
    message: string,
    public status: number,
    public detail?: string
  ) {
    super(message)
    this.name = 'ApiError'
  }
}

async function apiFetch<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const { token } = useAuthStore.getState()

    const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string>),
  }

  if (token) {
    headers.Authorization = `Bearer ${token}`
  }

  const response = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers,
  })

  if (!response.ok) {
        if (response.status === 401) {
      useAuthStore.getState().logout()
      throw new ApiClientError('Unauthorized', 401)
    }

    let errorDetail: string
    try {
      const errorData: { detail: string } = await response.json()
      errorDetail = errorData.detail
    } catch {
      errorDetail = 'An error occurred'
    }

    throw new ApiClientError(
      `HTTP ${response.status}: ${response.statusText}`,
      response.status,
      errorDetail
    )
  }

  return response.json()
}

// Auth endpoints
export const authApi = {
  login: async (credentials: LoginRequest): Promise<LoginResponse> => {
    return apiFetch<LoginResponse>('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    })
  },
}

// Shows endpoints
export const showsApi = {
  getAll: async (): Promise<Show[]> => {
    return apiFetch<Show[]>('/shows')
  },

  getWatched: async (): Promise<Show[]> => {
    return apiFetch<Show[]>('/shows?watched=true')
  },

  getUnwatched: async (): Promise<Show[]> => {
    return apiFetch<Show[]>('/shows?watched=false')
  },

  add: async (data: AddShowRequest): Promise<Show> => {
    return apiFetch<Show>('/shows', {
      method: 'POST',
      body: JSON.stringify(data),
    })
  },

  update: async (id: number, data: UpdateShowRequest): Promise<Show> => {
    return apiFetch<Show>(`/shows/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(data),
    })
  },

  delete: async (id: number): Promise<void> => {
    return apiFetch<void>(`/shows/${id}`, {
      method: 'DELETE',
    })
  },

  watch: async (id: number, data: WatchShowRequest): Promise<Show> => {
    return apiFetch<Show>(`/shows/${id}/watch`, {
      method: 'POST',
      body: JSON.stringify(data),
    })
  },

  unwatch: async (id: number): Promise<void> => {
    return apiFetch<void>(`/shows/${id}/watch`, {
      method: 'DELETE',
    })
  },
}

// Users endpoints
export const usersApi = {
  getWatched: async (username: string): Promise<Show[]> => {
    return apiFetch<Show[]>(`/users/${username}/watched`)
  },

  getUnwatched: async (username: string): Promise<Show[]> => {
    return apiFetch<Show[]>(`/users/${username}/unwatched`)
  },
}

export { ApiClientError }
