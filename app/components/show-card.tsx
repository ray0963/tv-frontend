'use client'

import { useState } from 'react'
import { Edit3, Trash2, MoreVertical } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { WatchedToggle } from './watched-toggle'
import { ConfirmDialog } from './confirm-dialog'
import type { Show } from '../../lib/types'

interface ShowCardProps {
  show: Show
  onUpdate: (id: number, title: string) => void
  onDelete: (id: number) => void
  onWatch: (id: number, rating: 1 | 2 | 3 | 4 | 5) => void
  onUnwatch: (id: number) => void
  disabled?: boolean
}

export function ShowCard({
  show,
  onUpdate,
  onDelete,
  onWatch,
  onUnwatch,
  disabled = false
}: ShowCardProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [editTitle, setEditTitle] = useState(show.title)
  const [showMenu, setShowMenu] = useState(false)
  const [showDeleteDialog, setShowDeleteDialog] = useState(false)

  const handleEdit = () => {
    setIsEditing(true)
    setShowMenu(false)
  }

  const handleSave = () => {
    if (editTitle.trim() && editTitle !== show.title) {
      onUpdate(show.id, editTitle.trim())
    }
    setIsEditing(false)
  }

  const handleCancel = () => {
    setEditTitle(show.title)
    setIsEditing(false)
  }

  const handleDelete = () => {
    setShowDeleteDialog(true)
    setShowMenu(false)
  }

  const confirmDelete = () => {
    onDelete(show.id)
    setShowDeleteDialog(false)
  }

  return (
    <>
      <motion.div
        layout
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        className="group relative bg-card border border-border rounded-2xl p-4 crt-border crt-hover"
      >
        {/* Title Section */}
        <div className="mb-3">
          {isEditing ? (
            <div className="flex items-center space-x-2">
              <input
                type="text"
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleSave()
                  if (e.key === 'Escape') handleCancel()
                }}
                className="flex-1 bg-muted border border-border rounded px-3 py-2 text-foreground font-mono focus:outline-none focus:ring-2 focus:ring-accent"
                autoFocus
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleSave}
                className="px-3 py-2 bg-accent text-accent-foreground rounded hover:bg-accent/90 transition-colors text-sm"
              >
                Save
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleCancel}
                className="px-3 py-2 bg-muted hover:bg-muted/80 rounded transition-colors text-sm"
              >
                Cancel
              </motion.button>
            </div>
          ) : (
            <h3 className="text-lg font-semibold text-foreground font-mono truncate">
              {show.title}
            </h3>
          )}
        </div>

        {/* Actions Section */}
        <div className="flex items-center justify-between">
          <WatchedToggle
            show={show}
            onToggle={(rating) => onWatch(show.id, (rating || 3) as 1 | 2 | 3 | 4 | 5)}
            onUnwatch={() => onUnwatch(show.id)}
            disabled={disabled}
          />

          {/* Menu Button */}
          <div className="relative">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowMenu(!showMenu)}
              className="p-2 rounded-lg bg-muted hover:bg-muted/80 transition-colors text-muted-foreground hover:text-accent"
              disabled={disabled}
            >
              <MoreVertical className="h-4 w-4" />
            </motion.button>

            <AnimatePresence>
              {showMenu && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9, y: -10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9, y: -10 }}
                  className="absolute top-full right-0 mt-2 p-2 bg-card border border-border rounded-lg shadow-lg z-10 min-w-[120px]"
                >
                  <div className="space-y-1">
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      onClick={handleEdit}
                      className="w-full flex items-center space-x-2 px-3 py-2 text-sm text-left hover:bg-muted rounded transition-colors"
                    >
                      <Edit3 className="h-3 w-3" />
                      <span>Edit</span>
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      onClick={handleDelete}
                      className="w-full flex items-center space-x-2 px-3 py-2 text-sm text-left hover:bg-muted rounded transition-colors text-destructive"
                    >
                      <Trash2 className="h-3 w-3" />
                      <span>Delete</span>
                    </motion.button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Created Date */}
        <div className="mt-3 text-xs text-muted-foreground font-mono">
          Created: {new Date(show.created_at).toLocaleDateString()}
        </div>
      </motion.div>

      {/* Delete Confirmation Dialog */}
      <ConfirmDialog
        isOpen={showDeleteDialog}
        onClose={() => setShowDeleteDialog(false)}
        onConfirm={confirmDelete}
        title="Delete Show"
        message={`Are you sure you want to delete "${show.title}"? This action cannot be undone.`}
        confirmText="Delete"
        confirmVariant="destructive"
      />
    </>
  )
}
