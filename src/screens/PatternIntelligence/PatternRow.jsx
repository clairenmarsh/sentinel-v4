import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { C } from '../../constants/colors'
import { fmtGBP, ACTION_LABELS, ROLE_DEFAULTS } from '../../data/dataHelpers'
import EffectivenessBadge from '../../shared/EffectivenessBadge'
import ThreeLayerCostDisplay from '../../shared/ThreeLayerCostDisplay'
import CostTrendSparkline from '../../shared/CostTrendSparkline'
import QLPrepIndicator from '../../shared/QLPrepIndicator'

export default function PatternRow({ pattern, rank, role }) {
  const navigate = useNavigate()
  const [hovered, setHovered] = useState(false)

  const {
    id,
    partNumber,
    partDescription,
    major,
    minor,
    failure,
    defectSource,
    valueStream,
    opStation,
    causalArea,
    recurrence,
    effectiveness,
    cost,
    autoPrepared,
    suggestedNextAction,
  } = pattern

  const roleDefaults = ROLE_DEFAULTS[role]
  const actionLabel = ACTION_LABELS[suggestedNextAction] || suggestedNextAction

  return (
    <div
      onClick={() => navigate(`/pattern/${id}`)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: hovered ? 'rgba(36,53,80,0.7)' : C.card,
        border: `1px solid ${C.border}`,
        borderRadius: 8,
        padding: 16,
        marginBottom: 8,
        cursor: 'pointer',
        transition: 'background 0.15s',
      }}
    >
      {/* Top line: part + badge + source */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6, flexWrap: 'wrap' }}>
        <span style={{ fontSize: 13, fontWeight: 700, color: C.white }}>
          {partNumber} — {partDescription}
        </span>
        <EffectivenessBadge state={effectiveness?.state} />
        <span style={{
          fontSize: 10,
          color: C.muted,
          background: 'rgba(36,53,80,0.6)',
          padding: '2px 8px',
          borderRadius: 3,
          fontWeight: 600,
        }}>
          {defectSource}
        </span>
      </div>

      {/* Taxonomy */}
      <div style={{ fontSize: 11, color: C.muted, marginBottom: 4, lineHeight: '16px' }}>
        {major} &middot; {minor} &middot; {failure}
      </div>

      {/* Context line */}
      <div style={{ fontSize: 11, color: C.muted, marginBottom: 6, lineHeight: '16px', display: 'flex', gap: 12, flexWrap: 'wrap' }}>
        <span style={{ color: recurrence?.countLast12Months >= 100 ? C.accent : C.muted, fontWeight: recurrence?.countLast12Months >= 100 ? 700 : 400 }}>
          {'↻'} {recurrence?.countLast12Months}
        </span>
        <span>{valueStream}</span>
        <span>{opStation}</span>
        <span>{causalArea}</span>
      </div>

      {/* Auto-prepared */}
      {autoPrepared && (
        <div style={{ marginBottom: 6 }}>
          <QLPrepIndicator autoPrepared={autoPrepared} compact />
        </div>
      )}

      {/* Cost stack */}
      <div style={{ marginBottom: 8 }}>
        <ThreeLayerCostDisplay cost={cost} compact />
      </div>

      {/* Bottom row: sparkline + action label + button */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
        <div style={{ width: 200, flexShrink: 0 }}>
          <CostTrendSparkline
            data={recurrence?.monthlyTrend}
            axis={recurrence?.monthsAxis}
            height={36}
            mode="compact"
          />
        </div>

        <div style={{ flex: 1, fontSize: 11, color: C.muted, textAlign: 'center' }}>
          {actionLabel}
        </div>

        <button
          onClick={(e) => {
            e.stopPropagation()
          }}
          style={{
            background: C.accent,
            color: '#fff',
            border: 'none',
            borderRadius: 4,
            padding: '6px 14px',
            fontSize: 11,
            fontWeight: 600,
            cursor: 'pointer',
            whiteSpace: 'nowrap',
            flexShrink: 0,
          }}
        >
          {roleDefaults.rowAction}
        </button>
      </div>
    </div>
  )
}
