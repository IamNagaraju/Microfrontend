import type { ButtonHTMLAttributes } from 'react'

export function Button(
  props: ButtonHTMLAttributes<HTMLButtonElement>
) {
  return (
    <button
      {...props}
      style={{
        padding: '8px 16px',
        borderRadius: '6px',
        border: 'none',
        cursor: 'pointer',
        background: 'var(--color-primary)',
        color: 'var(--color-background)',
        ...props.style,
      }}
    />
  )
}