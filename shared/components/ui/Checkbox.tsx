import React from 'react'
import { cn } from '@/shared/lib/utils'

interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: string
}

export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  ({ label, className, ...props }, ref) => {
    return (
      <label className="flex items-center cursor-pointer group">
        <input
          ref={ref}
          type="checkbox"
          className={cn(
            'w-5 h-5 rounded border-gray-300 text-blue-600',
            'focus:ring-2 focus:ring-blue-500 focus:ring-offset-2',
            'transition-colors duration-200',
            'cursor-pointer',
            className
          )}
          {...props}
        />
        {label && (
          <span className="ml-2 text-sm text-gray-700 group-hover:text-gray-900">
            {label}
          </span>
        )}
      </label>
    )
  }
)

Checkbox.displayName = 'Checkbox'
