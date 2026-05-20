import React from 'react'
import { C } from '../../constants/colors'

const SORT_OPTIONS = [
  { value: 'totalCost', label: 'Total annual exposure' },
  { value: 'recurrence', label: 'Recurrence count' },
  { value: 'effectiveness', label: 'Effectiveness state' },
  { value: 'recentlyRaised', label: 'Recently raised' },
]

export default function SortSelector({ sortBy, onChange }) {
  return (
    <select
      value={sortBy}
      onChange={e => onChange(e.target.value)}
      style={{
        background: 'rgba(14,30,50,0.8)',
        border: `1px solid ${C.border}`,
        borderRadius: 4,
        padding: '6px 10px',
        color: C.white,
        fontSize: 12,
        outline: 'none',
        cursor: 'pointer',
        appearance: 'none',
        WebkitAppearance: 'none',
        paddingRight: 28,
        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='6'%3E%3Cpath d='M0 0l5 6 5-6z' fill='%238BA3C1'/%3E%3C/svg%3E")`,
        backgroundRepeat: 'no-repeat',
        backgroundPosition: 'right 10px center',
      }}
    >
      {SORT_OPTIONS.map(opt => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
  )
}
