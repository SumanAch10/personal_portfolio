import { forwardRef } from 'react'

const variants = {
  primary: 'bg-accent hover:bg-accent-hover text-white border border-accent hover:border-accent-hover',
  outline: 'bg-transparent hover:bg-accent-dim text-accent border border-accent',
  ghost: 'bg-transparent hover:bg-surface-2 text-text-secondary hover:text-text-primary border border-transparent',
}

const sizes = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-6 py-3 text-base',
}

const Button = forwardRef(function Button(
  { children, variant = 'primary', size = 'md', className = '', disabled, ...props },
  ref
) {
  return (
    <button
      ref={ref}
      disabled={disabled}
      className={`
        inline-flex items-center justify-center gap-2 rounded-md font-medium
        transition-all duration-200 cursor-pointer
        disabled:opacity-50 disabled:cursor-not-allowed
        ${variants[variant]}
        ${sizes[size]}
        ${className}
      `}
      {...props}
    >
      {children}
    </button>
  )
})

export default Button
