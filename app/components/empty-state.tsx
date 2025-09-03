'use client'

import { Tv, Plus } from 'lucide-react'
import { motion } from 'framer-motion'

interface EmptyStateProps {
  title: string
  message: string
  actionText?: string
  onAction?: () => void
  showAction?: boolean
}

export function EmptyState({
  title,
  message,
  actionText = 'Add Your First Show',
  onAction,
  showAction = true
}: EmptyStateProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="text-center py-12 px-4"
    >
      <div className="max-w-md mx-auto">
        {/* Icon */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
          className="mx-auto w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-6"
        >
          <Tv className="h-8 w-8 text-muted-foreground" />
        </motion.div>

        {/* Text */}
        <motion.h3
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-xl font-semibold text-foreground font-mono mb-2"
        >
          {title}
        </motion.h3>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-muted-foreground mb-6"
        >
          {message}
        </motion.p>

        {/* Action Button */}
        {showAction && onAction && (
          <motion.button
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onAction}
            className="inline-flex items-center space-x-2 px-6 py-3 bg-accent text-accent-foreground rounded-lg hover:bg-accent/90 transition-all font-mono font-medium"
          >
            <Plus className="h-4 w-4" />
            <span>{actionText}</span>
          </motion.button>
        )}
      </div>
    </motion.div>
  )
}
