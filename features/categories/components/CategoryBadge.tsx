'use client'

import React from 'react'
import { cn } from '@/shared/lib/utils'

interface CategoryBadgeProps {
  name: string
  color: string
  className?: string
  onClick?: () => void
}

export function CategoryBadge({ name, color, className, onClick }: CategoryBadgeProps) {
  return (
    <span
      onClick={onClick}
      className={cn(
        'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium',
        onClick && 'cursor-pointer hover:opacity-80 transition-opacity',
        className
      )}
      style={{
        backgroundColor: `${color}20`,
        color: color,
        borderColor: color,
        borderWidth: '1px',
      }}
    >
      {name}
    </span>
  )
}
