import React from 'react'
import { C } from '../../constants/colors'
import EffectivenessBadge from '../../shared/EffectivenessBadge'

export default function SummarySection({ pattern }) {
  const {
    partNumber,
    partDescription,
    major,
    minor,
    failure,
    defectSource,
    valueStream,
    opStation,
    processType,
    causalArea,
    autoPrepared,
  } = pattern

  const metaRows = [
    { label: 'Defect Source', value: defectSource },
    { label: 'Value Stream', value: valueStream },
    { label: 'Op Station', value: opStation },
    { label: 'Process Type', value: processType },
    { label: 'Causal Area', value: causalArea },
    { label: 'Offender', value: autoPrepared?.offenderIdentified || 'Unknown' },
  ]

  return (
    <div style={{
      backgroundColor: C.card,
      border: `1px solid ${C.border}`,
      borderRadius: 8,
      padding: '20px 24px',
    }}>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 16,
      }}>
        <div>
          <div style={{ fontSize: 11, color: C.muted, marginBottom: 4 }}>
            {pattern.id}
          </div>
          <div style={{ fontSize: 20, fontWeight: 700, color: C.white }}>
            {partNumber} &mdash; {partDescription}
          </div>
        </div>
        <EffectivenessBadge state={pattern.effectiveness.state} size="full" />
      </div>

      <div style={{
        fontSize: 13,
        color: C.muted,
        marginBottom: 16,
        paddingBottom: 16,
        borderBottom: `1px solid ${C.borderLight}`,
      }}>
        <span style={{ color: C.white, fontWeight: 600 }}>{major}</span>
        {' · '}
        <span>{minor}</span>
        {' · '}
        <span>{failure}</span>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '10px 32px',
      }}>
        {metaRows.map(({ label, value }) => (
          <div key={label} style={{ fontSize: 13 }}>
            <span style={{ color: C.muted }}>{label}: </span>
            <span style={{ color: C.white, fontWeight: 500 }}>{value}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
