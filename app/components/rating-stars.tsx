'use client'

import { Star } from 'lucide-react'
import { motion } from 'framer-motion'

interface RatingStarsProps {
  rating: 1 | 2 | 3 | 4 | 5
  onRatingChange: (rating: 1 | 2 | 3 | 4 | 5) => void
  size?: 'sm' | 'md' | 'lg'
  interactive?: boolean
}

export function RatingStars({
  rating,
  onRatingChange,
  size = 'md',
  interactive = true
}: RatingStarsProps) {
  const sizeClasses = {
    sm: 'h-3 w-3',
    md: 'h-4 w-4',
    lg: 'h-5 w-5'
  }

  const handleClick = (newRating: 1 | 2 | 3 | 4 | 5) => {
    if (interactive) {
      onRatingChange(newRating)
    }
  }

  return (
    <div className="flex items-center space-x-1">
      {([1, 2, 3, 4, 5] as const).map((star) => (
        <motion.button
          key={star}
          whileHover={interactive ? { scale: 1.2 } : {}}
          whileTap={interactive ? { scale: 0.9 } : {}}
          onClick={() => handleClick(star)}
          disabled={!interactive}
          className={`transition-colors ${
            interactive ? 'cursor-pointer hover:text-accent' : 'cursor-default'
          } ${
            star <= rating
              ? 'text-yellow-400 fill-yellow-400'
              : 'text-muted-foreground'
          }`}
        >
          <Star className={sizeClasses[size]} />
        </motion.button>
      ))}
    </div>
  )
}
