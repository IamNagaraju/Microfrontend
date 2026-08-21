import type { HTMLAttributes } from 'react'

export function Card(
  props: HTMLAttributes<HTMLDivElement>
) {
  return (
    <div
      {...props}
      style={{
        border: '1px solid #ddd',
        borderRadius: '8px',
        padding: '16px',
        marginBottom: '12px',
        ...props.style,
      }}
    />
  )
}