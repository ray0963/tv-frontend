'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Monitor, LogOut } from 'lucide-react'
import { useAuthStore } from '../../lib/store'
import { motion } from 'framer-motion'

export function Header() {
  const { user, logout } = useAuthStore()
  const router = useRouter()

  const handleLogout = () => {
    logout()
    router.push('/login')
  }

  if (!user) return null

  return (
    <header className="border-b border-border/40 bg-background/80 backdrop-blur-sm">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3 group">
            <motion.div
              whileHover={{ scale: 1.1 }}
              className="relative"
            >
              <Monitor className="h-8 w-8 text-accent" />
              <div className="absolute inset-0 h-8 w-8 bg-accent/20 rounded-full blur-sm group-hover:bg-accent/30 transition-colors" />
              <div className="absolute inset-0 h-8 w-8 bg-accent/10 rounded-full animate-pulse-glow" />
            </motion.div>
            <div className="flex flex-col">
              <span className="font-mono text-xl font-semibold text-accent tracking-wider terminal-text">
                TV TRACKER
              </span>
              <span className="text-xs text-muted-foreground font-mono">
                v1.0.0
              </span>
            </div>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            <Link
              href="/"
              className="text-muted-foreground hover:text-accent transition-colors font-mono"
            >
              SHOWS
            </Link>
          </nav>

          {/* User Menu */}
          <div className="flex items-center space-x-4">
            <div className="hidden md:block text-right">
              <div className="text-sm font-mono text-accent">{user}</div>
              <div className="text-xs text-muted-foreground">USER</div>
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleLogout}
              className="p-2 rounded-lg bg-muted hover:bg-muted/80 transition-colors text-muted-foreground hover:text-accent"
              title="Logout"
            >
              <LogOut className="h-4 w-4" />
            </motion.button>
          </div>
        </div>
      </div>
    </header>
  )
}
