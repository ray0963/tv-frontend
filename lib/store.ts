import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface AuthState {
  user: string | null
  token: string | null
  login: (user: string, token: string) => void
  logout: () => void
  isAuthenticated: () => boolean
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      login: (user: string, token: string) => set({ user, token }),
      logout: () => set({ user: null, token: null }),
      isAuthenticated: () => {
        const { token } = get()
        return !!token
      },
    }),
    {
      name: 'tv-tracker-auth',
      partialize: (state) => ({ user: state.user, token: state.token }),
    }
  )
)
