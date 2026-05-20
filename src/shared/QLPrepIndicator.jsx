import React from 'react'
import { C } from '../constants/colors'

export default function QLPrepIndicator({ autoPrepared, compact = true }) {
  if (!autoPrepared) return null

  const { hoursSaved, items, problemStatement } = autoPrepared

  if (compact) {
    return (
      <div style={{
        fontSize: 11,
        fontStyle: 'italic',
        color: C.muted,
        lineHeight: '16px',
      }}>
        {'✓'} Auto-prepared — ~{hoursSaved ?? 2}h saved
      </div>
    )
  }

  return (
    <div style={{
      backgroundColor: 'rgba(36,53,80,0.5)',
      borderRadius: 6,
      padding: '12px 16px',
      border: `1px solid ${C.border}`,
    }}>
      <div style={{
        fontSize: 13,
        fontWeight: 700,
        color: C.white,
        marginBottom: 8,
      }}>
        {'✓'} Quality Liaison auto-prepared — ~{hoursSaved ?? 2}h saved
      </div>

      {items && items.length > 0 && (
        <ul style={{
          margin: '0 0 10px 0',
          paddingLeft: 18,
          fontSize: 12,
          color: C.muted,
          lineHeight: '20px',
        }}>
          {items.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      )}

      {problemStatement && (
        <div style={{
          marginBottom: 10,
          padding: '8px 10px',
          backgroundColor: 'rgba(0,0,0,0.2)',
          borderRadius: 4,
          fontSize: 12,
          color: C.white,
          lineHeight: '18px',
        }}>
          <div style={{ fontSize: 10, color: C.muted, fontWeight: 600, marginBottom: 4 }}>
            PROBLEM STATEMENT
          </div>
          {problemStatement}
        </div>
      )}

      <button
        disabled
        style={{
          backgroundColor: 'transparent',
          border: `1px solid ${C.border}`,
          borderRadius: 4,
          padding: '4px 12px',
          color: C.muted,
          fontSize: 11,
          cursor: 'not-allowed',
          opacity: 0.5,
        }}
      >
        [Edit problem statement]
      </button>
    </div>
  )
}
