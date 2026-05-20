import React from 'react'

const LEVEL_CONFIG = {
  high: {
    bg: 'rgba(129,199,132,0.2)',
    color: '#81C784',
    label: 'High confidence',
  },
  medium: {
    bg: 'rgba(255,183,77,0.2)',
    color: '#FFB74D',
    label: 'Medium confidence',
  },
  low: {
    bg: 'rgba(229,115,115,0.2)',
    color: '#E57373',
    label: 'Low confidence',
  },
}

export default function ConfidenceIndicator({ level }) {
  const cfg = LEVEL_CONFIG[level]
  if (!cfg) return null

  return (
    <span style={{
      display: 'inline-block',
      borderRadius: 3,
      fontSize: 10,
      fontWeight: 700,
      padding: '2px 8px',
      backgroundColor: cfg.bg,
      color: cfg.color,
      whiteSpace: 'nowrap',
      lineHeight: '16px',
    }}>
      {cfg.label}
    </span>
  )
}
