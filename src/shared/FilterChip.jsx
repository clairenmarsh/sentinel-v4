import React from 'react'
import { C } from '../constants/colors'

export default function FilterChip({ label, active, onClick }) {
  const style = {
    display: 'inline-block',
    borderRadius: 3,
    fontSize: 11,
    fontWeight: 600,
    padding: '4px 12px',
    cursor: 'pointer',
    userSelect: 'none',
    transition: 'background-color 0.15s, border-color 0.15s',
    backgroundColor: active ? C.accent : 'transparent',
    color: active ? '#fff' : C.muted,
    border: active ? `1px solid ${C.accent}` : `1px solid ${C.border}`,
    lineHeight: '16px',
  }

  return (
    <span style={style} onClick={onClick} role="button" tabIndex={0}>
      {label}
    </span>
  )
}
