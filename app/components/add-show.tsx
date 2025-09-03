'use client'

import { useState } from 'react'
import { Plus, Loader2 } from 'lucide-react'
import { motion } from 'framer-motion'

interface AddShowProps {
  onAdd: (title: string) => Promise<void>
  disabled?: boolean
}

export function AddShow({ onAdd, disabled = false }: AddShowProps) {
  const [title, setTitle] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim() || isLoading) return

    setIsLoading(true)
    try {
      await onAdd(title.trim())
      setTitle('')
    } catch (error) {
      // Error handling is done by the parent component
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <motion.form
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      onSubmit={handleSubmit}
      className="flex items-center space-x-3 p-4 bg-card border border-border rounded-2xl crt-border"
    >
      <div className="flex-1">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter show title..."
          disabled={disabled || isLoading}
          className="w-full bg-muted/50 border border-border rounded-lg px-4 py-3 text-foreground font-mono placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent focus:bg-muted/80 transition-all"
        />
      </div>

      <motion.button
        type="submit"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        disabled={!title.trim() || disabled || isLoading}
        className="px-6 py-3 neon-button text-accent-foreground rounded-lg hover:bg-accent/90 disabled:opacity-50 disabled:cursor-not-allowed transition-all font-mono font-medium"
      >
        {isLoading ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          <div className="flex items-center space-x-2">
            <Plus className="h-4 w-4" />
            <span>ADD SHOW</span>
          </div>
        )}
      </motion.button>
    </motion.form>
  )
}
