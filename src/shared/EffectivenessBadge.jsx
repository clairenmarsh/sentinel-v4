import React from 'react'
import { C } from '../constants/colors'

const STATE_CONFIG = {
  no_action_taken: {
    bg: 'rgba(229,115,115,0.2)',
    color: '#E57373',
    label: 'No PCA',
    fullLabel: 'No PCA raised',
    icon: '⚠',
  },
  in_draft_or_review: {
    bg: 'rgba(100,181,246,0.2)',
    color: '#64B5F6',
    label: 'PCA Draft',
    fullLabel: 'PCA in draft / review',
    icon: null,
  },
  approved_not_implemented: {
    bg: 'rgba(255,183,77,0.2)',
    color: '#FFB74D',
    label: 'Awaiting impl.',
    fullLabel: 'Approved, awaiting implementation',
    icon: null,
  },
  verification_in_progress: {
    bg: 'rgba(100,181,246,0.15)',
    color: '#90CAF9',
    label: 'Verifying',
    fullLabel: 'Verification in progress',
    icon: null,
  },
  effective: {
    bg: 'rgba(129,199,132,0.2)',
    color: '#81C784',
    label: 'CA Effective',
    fullLabel: 'Corrective action effective',
    icon: null,
  },
  partially_effective: {
    bg: 'rgba(255,183,77,0.15)',
    color: '#FFD54F',
    label: 'Partially effective',
    fullLabel: 'Partially effective',
    icon: null,
  },
  ineffective: {
    bg: 'rgba(229,115,115,0.2)',
    color: '#E57373',
    label: 'CA Ineffective',
    fullLabel: 'Corrective action ineffective',
    icon: null,
  },
  closed_loop_not_closed: {
    bg: 'rgba(229,115,115,0.2)',
    color: '#E57373',
    label: 'FMEA not updated',
    fullLabel: 'FMEA not updated (loop not closed)',
    icon: null,
  },
}

export default function EffectivenessBadge({ state, size = 'compact' }) {
  const cfg = STATE_CONFIG[state]
  if (!cfg) return null

  const isCompact = size === 'compact'

  const style = {
    display: 'inline-block',
    borderRadius: 3,
    fontSize: isCompact ? 10 : 12,
    fontWeight: 700,
    padding: isCompact ? '2px 8px' : '4px 12px',
    backgroundColor: cfg.bg,
    color: cfg.color,
    whiteSpace: 'nowrap',
    lineHeight: isCompact ? '16px' : '18px',
    letterSpacing: '0.02em',
  }

  const label = isCompact ? cfg.label : cfg.fullLabel

  return (
    <span style={style}>
      {cfg.icon && <span style={{ marginRight: 4 }}>{cfg.icon}</span>}
      {label}
    </span>
  )
}
