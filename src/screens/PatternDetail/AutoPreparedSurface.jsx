import React from 'react'
import { C } from '../../constants/colors'

export default function AutoPreparedSurface({ autoPrepared }) {
  if (!autoPrepared) return null

  const {
    categorized,
    offenderIdentified,
    problemStatement,
    recurrenceDetected,
    estimatedQLHoursSaved,
  } = autoPrepared

  const checks = [
    { label: 'Categorized', done: categorized },
    { label: 'Offender identified', done: !!offenderIdentified },
    { label: 'Problem statement drafted', done: !!problemStatement },
    { label: 'Recurrence detected', done: recurrenceDetected },
  ]

  return (
    <div style={{
      backgroundColor: C.card,
      border: `1px solid ${C.border}`,
      borderLeft: `4px solid ${C.green}`,
      borderRadius: 8,
      padding: '20px 24px',
    }}>
      <div style={{
        fontSize: 15,
        fontWeight: 700,
        color: C.green,
        marginBottom: 14,
      }}>
        &#10003; Auto-prepared by Sentinel
      </div>

      <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 6,
        marginBottom: 16,
      }}>
        {checks.map(({ label, done }) => (
          <div key={label} style={{ fontSize: 13, color: C.white }}>
            <span style={{ color: done ? C.green : C.red, marginRight: 8 }}>
              {done ? '✓' : '✗'}
            </span>
            {label}
          </div>
        ))}
      </div>

      <div style={{
        fontSize: 13,
        color: C.muted,
        marginBottom: 16,
        fontStyle: 'italic',
      }}>
        Estimated {estimatedQLHoursSaved} hours of manual Quality Lead investigation eliminated.
      </div>

      <div style={{
        backgroundColor: C.bgLight,
        borderRadius: 6,
        padding: '14px 16px',
        fontSize: 13,
        lineHeight: '20px',
        color: C.white,
        marginBottom: 14,
      }}>
        {problemStatement}
      </div>

      <button
        disabled
        style={{
          background: 'none',
          border: `1px solid ${C.border}`,
          color: C.muted,
          fontSize: 13,
          padding: '6px 14px',
          borderRadius: 6,
          cursor: 'not-allowed',
          opacity: 0.5,
        }}
      >
        Edit problem statement
      </button>
    </div>
  )
}
