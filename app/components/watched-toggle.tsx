'use client'

import { useState } from 'react'
import { Eye, EyeOff, Star } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { RatingStars } from './rating-stars'
import type { Show } from '../../lib/types'

interface WatchedToggleProps {
  show: Show
  onToggle: (rating?: 1 | 2 | 3 | 4 | 5) => void
  onUnwatch: () => void
  disabled?: boolean
}

export function WatchedToggle({
  show,
  onToggle,
  onUnwatch,
  disabled = false
}: WatchedToggleProps) {
  const [showRating, setShowRating] = useState(false)
  const [tempRating, setTempRating] = useState<1 | 2 | 3 | 4 | 5>((show.rating || 3) as 1 | 2 | 3 | 4 | 5)

  const handleToggle = () => {
    if (show.watched) {
      onUnwatch()
    } else {
      setShowRating(true)
    }
  }

  const handleRatingSubmit = () => {
    onToggle(tempRating)
    setShowRating(false)
  }

  const handleCancel = () => {
    setShowRating(false)
    setTempRating((show.rating || 3) as 1 | 2 | 3 | 4 | 5)
  }

  return (
    <div className="relative">
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={handleToggle}
        disabled={disabled}
        className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-all ${
          show.watched
            ? 'bg-green-500/20 text-green-400 border border-green-500/30'
            : 'bg-muted text-muted-foreground hover:text-accent hover:bg-muted/80'
        } ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
      >
        {show.watched ? (
          <>
            <Eye className="h-4 w-4" />
            <span className="text-sm font-mono">WATCHED</span>
            {show.rating && (
              <div className="flex items-center space-x-1">
                <Star className="h-3 w-3 text-yellow-400 fill-yellow-400" />
                <span className="text-xs">{show.rating}</span>
              </div>
            )}
          </>
        ) : (
          <>
            <EyeOff className="h-4 w-4" />
            <span className="text-sm font-mono">UNWATCHED</span>
          </>
        )}
      </motion.button>

      <AnimatePresence>
        {showRating && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: -10 }}
            className="absolute top-full left-0 mt-2 p-4 bg-card border border-border rounded-lg shadow-lg z-10 min-w-[200px]"
          >
            <div className="space-y-3">
              <div className="text-sm font-mono text-center">RATE THIS SHOW</div>
              <div className="flex justify-center">
                <RatingStars
                  rating={tempRating}
                  onRatingChange={setTempRating}
                  size="lg"
                />
              </div>
              <div className="flex space-x-2">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleCancel}
                  className="flex-1 px-3 py-2 text-sm bg-muted hover:bg-muted/80 rounded transition-colors"
                >
                  Cancel
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleRatingSubmit}
                  className="flex-1 px-3 py-2 text-sm bg-accent text-accent-foreground rounded hover:bg-accent/90 transition-colors"
                >
                  Rate
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
