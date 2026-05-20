import React from 'react'
import { C } from '../../constants/colors'
import { ACTION_LABELS, ACTION_DESCRIPTIONS } from '../../data/dataHelpers'

export default function SuggestedActionPanel({ pattern }) {
  const { suggestedNextAction, effectiveness } = pattern
  const label = ACTION_LABELS[suggestedNextAction] || suggestedNextAction
  const description = ACTION_DESCRIPTIONS[suggestedNextAction] || ''

  const isIneffective = effectiveness.state === 'ineffective'
  const isClosedLoopNotClosed = effectiveness.state === 'closed_loop_not_closed'
  const action0 = effectiveness.priorActions?.[0]

  return (
    <div style={{
      backgroundColor: C.card,
      border: `1px solid ${C.border}`,
      borderRadius: 8,
      padding: '20px 24px',
    }}>
      <div style={{
        fontSize: 14,
        fontWeight: 700,
        color: C.white,
        marginBottom: 14,
      }}>
        Suggested Next Action
      </div>

      <div style={{
        backgroundColor: 'rgba(255,74,7,0.08)',
        border: `1px solid rgba(255,74,7,0.25)`,
        borderRadius: 6,
        padding: '14px 18px',
        marginBottom: isIneffective || isClosedLoopNotClosed ? 14 : 0,
      }}>
        <div style={{
          fontSize: 15,
          fontWeight: 700,
          color: C.accent,
          marginBottom: 6,
        }}>
          {label}
        </div>
        <div style={{
          fontSize: 13,
          color: C.muted,
          lineHeight: '20px',
        }}>
          {description}
        </div>
      </div>

      {isIneffective && action0 && (
        <div style={{
          fontSize: 13,
          color: C.redLight,
          lineHeight: '20px',
          padding: '10px 0 0',
        }}>
          Prior approach: {action0.details || 'Details unavailable'}.
          Sentinel suggests alternatives below.
        </div>
      )}

      {isClosedLoopNotClosed && (
        <div style={{
          fontSize: 13,
          color: C.redLight,
          lineHeight: '20px',
          padding: '10px 0 0',
        }}>
          Primary suggestion: close the documentation loop &mdash; update FMEA, Control Plan, and Standard Work.
        </div>
      )}
    </div>
  )
}
