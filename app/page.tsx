'use client'

import { useState, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { useAuthStore } from '../lib/store'
import { showsApi } from '../lib/api'
import { AddShow } from './components/add-show'
import { ShowCard } from './components/show-card'
import { EmptyState } from './components/empty-state'
import { Search, Filter } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import useSWR, { mutate } from 'swr'
import type { Show } from '../lib/types'

type TabType = 'all' | 'watched' | 'unwatched'

export default function HomePage() {
  const { user, isAuthenticated } = useAuthStore()
  const router = useRouter()
  const [activeTab, setActiveTab] = useState<TabType>('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  // Redirect if not authenticated
  if (!isAuthenticated()) {
    router.push('/login')
    return null
  }

  // Fetch shows based on active tab
  const { data: shows = [], error, isLoading: isLoadingShows } = useSWR(
    ['shows', activeTab],
    async () => {
      switch (activeTab) {
        case 'watched':
          return showsApi.getWatched()
        case 'unwatched':
          return showsApi.getUnwatched()
        default:
          return showsApi.getAll()
      }
    }
  )

  // Filter shows based on search query
  const filteredShows = shows.filter(show =>
    show.title.toLowerCase().includes(searchQuery.toLowerCase())
  )

  // Add new show
  const handleAddShow = useCallback(async (title: string) => {
    setIsLoading(true)
    try {
      await showsApi.add({ title })
      // Revalidate all show queries
      await mutate(['shows', 'all'])
      await mutate(['shows', 'watched'])
      await mutate(['shows', 'unwatched'])
    } catch (error) {
      console.error('Failed to add show:', error)
      throw error
    } finally {
      setIsLoading(false)
    }
  }, [])

  // Update show title
  const handleUpdateShow = useCallback(async (id: number, title: string) => {
    try {
      await showsApi.update(id, { title })
      // Revalidate all show queries
      await mutate(['shows', 'all'])
      await mutate(['shows', 'watched'])
      await mutate(['shows', 'unwatched'])
    } catch (error) {
      console.error('Failed to update show:', error)
      throw error
    }
  }, [])

  // Delete show
  const handleDeleteShow = useCallback(async (id: number) => {
    try {
      await showsApi.delete(id)
      // Revalidate all show queries
      await mutate(['shows', 'all'])
      await mutate(['shows', 'watched'])
      await mutate(['shows', 'unwatched'])
    } catch (error) {
      console.error('Failed to delete show:', error)
      throw error
    }
  }, [])

  // Watch show
  const handleWatchShow = useCallback(async (id: number, rating: 1 | 2 | 3 | 4 | 5) => {
    try {
      await showsApi.watch(id, { rating })
      // Revalidate all show queries
      await mutate(['shows', 'all'])
      await mutate(['shows', 'watched'])
      await mutate(['shows', 'unwatched'])
    } catch (error) {
      console.error('Failed to watch show:', error)
      throw error
    }
  }, [])

  // Unwatch show
  const handleUnwatchShow = useCallback(async (id: number) => {
    try {
      await showsApi.unwatch(id)
      // Revalidate all show queries
      await mutate(['shows', 'all'])
      await mutate(['shows', 'watched'])
      await mutate(['shows', 'unwatched'])
    } catch (error) {
      console.error('Failed to unwatch show:', error)
      throw error
    }
  }, [])

  const tabs: { id: TabType; label: string; count: number }[] = [
    { id: 'all', label: 'ALL SHOWS', count: shows.length },
    { id: 'watched', label: 'WATCHED', count: shows.filter(s => s.watched).length },
    { id: 'unwatched', label: 'UNWATCHED', count: shows.filter(s => !s.watched).length },
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-bold text-accent font-mono mb-2 terminal-text"
        >
          TV TRACKER
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-muted-foreground font-mono"
        >
          Welcome back, {user}!
        </motion.p>
      </div>

      {/* Add Show */}
      <AddShow onAdd={handleAddShow} disabled={isLoading} />

      {/* Tabs */}
      <div className="flex flex-col sm:flex-row items-center justify-between space-y-4 sm:space-y-0">
        <div className="flex space-x-1 bg-muted rounded-lg p-1">
          {tabs.map((tab) => (
            <motion.button
              key={tab.id}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-md text-sm font-mono transition-all ${
                activeTab === tab.id
                  ? 'bg-accent text-accent-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              {tab.label} ({tab.count})
            </motion.button>
          ))}
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search shows..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 pr-4 py-2 bg-muted border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent transition-all font-mono text-sm"
          />
        </div>
      </div>

      {/* Shows Grid */}
      <div className="min-h-[400px]">
        {isLoadingShows ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className="bg-muted/50 border border-border rounded-2xl p-4 animate-pulse"
              >
                <div className="h-6 bg-muted rounded mb-3" />
                <div className="h-4 bg-muted rounded mb-2" />
                <div className="h-4 bg-muted rounded w-2/3" />
              </div>
            ))}
          </div>
        ) : error ? (
          <div className="text-center py-12">
            <p className="text-destructive font-mono">
              Failed to load shows. Please try again.
            </p>
          </div>
        ) : filteredShows.length === 0 ? (
          <EmptyState
            title={searchQuery ? 'No Shows Found' : 'No Shows Yet'}
            message={
              searchQuery
                ? `No shows match "${searchQuery}". Try adjusting your search.`
                : activeTab === 'all'
                ? 'Start building your watchlist by adding your first show!'
                : `You haven't ${activeTab === 'watched' ? 'watched' : 'added'} any shows yet.`
            }
            onAction={() => setActiveTab('all')}
            showAction={!searchQuery}
          />
        ) : (
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            <AnimatePresence mode="popLayout">
              {filteredShows.map((show) => (
                <ShowCard
                  key={show.id}
                  show={show}
                  onUpdate={handleUpdateShow}
                  onDelete={handleDeleteShow}
                  onWatch={handleWatchShow}
                  onUnwatch={handleUnwatchShow}
                  disabled={isLoading}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </div>
  )
}
