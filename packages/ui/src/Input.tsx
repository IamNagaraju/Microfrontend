import type { InputHTMLAttributes } from 'react'

export function Input(
  props: InputHTMLAttributes<HTMLInputElement>
) {
  return (
    <input
      {...props}
      style={{
        padding: '8px',
        borderRadius: '6px',
        border: '1px solid #ccc',
        ...props.style,
      }}
    />
  )
}