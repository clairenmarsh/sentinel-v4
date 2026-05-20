import React from 'react'
import { C } from '../../constants/colors'

const cardBase = {
  background: 'rgba(36,53,80,0.4)',
  borderRadius: 8,
  padding: '14px 16px',
  flex: 1,
  minWidth: 0,
}

export default function StatsRibbon({ stats, onFilterRecurrentNoAction, onFilterClosedLoop, recurrentNoActionActive, closedLoopActive }) {
  const { topRecurrenceFinding, closedLoopFinding, qualityLeadStats } = stats

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12 }}>
      {/* Card 1: Recurrence finding */}
      <div
        style={{
          ...cardBase,
          borderLeft: `3px solid ${C.accent}`,
          cursor: 'pointer',
          outline: recurrentNoActionActive ? `1px solid ${C.accent}` : 'none',
        }}
        onClick={onFilterRecurrentNoAction}
        title="Click to filter: recurrent patterns with no PCA"
      >
        <div style={{ fontSize: 20, fontWeight: 700, color: C.white, lineHeight: '26px' }}>
          {topRecurrenceFinding?.top15PatternCount?.toLocaleString()} occurrences
        </div>
        <div style={{ fontSize: 12, color: C.muted, marginTop: 4, lineHeight: '18px' }}>
          across top 15 patterns — 0 PCAs raised
        </div>
        <div style={{ fontSize: 11, color: C.muted, marginTop: 8, lineHeight: '16px', opacity: 0.7 }}>
          ETQ tracks {'£'}0 against these. COPQ covers supplier chargebacks only.
        </div>
      </div>

      {/* Card 2: Closed loop finding */}
      <div
        style={{
          ...cardBase,
          borderLeft: `3px solid ${C.red}`,
          cursor: 'pointer',
          outline: closedLoopActive ? `1px solid ${C.red}` : 'none',
        }}
        onClick={onFilterClosedLoop}
        title="Click to filter: closed PCAs that never updated FMEA"
      >
        <div style={{ fontSize: 20, fontWeight: 700, color: C.white, lineHeight: '26px' }}>
          9.5%
        </div>
        <div style={{ fontSize: 12, color: C.muted, marginTop: 4, lineHeight: '18px' }}>
          of Approved PCAs update the FMEA
        </div>
        <div style={{ fontSize: 11, color: C.muted, marginTop: 8, lineHeight: '16px', opacity: 0.7 }}>
          {closedLoopFinding ? (closedLoopFinding.approvedPCAs - closedLoopFinding.approvedPCAsThatUpdateFMEA) : '—'} of {closedLoopFinding?.approvedPCAs} closed as status — never closed at source
        </div>
      </div>

      {/* Card 3: Quality lead stats */}
      <div
        style={{
          ...cardBase,
          borderLeft: `3px solid ${C.blue}`,
          cursor: 'default',
        }}
        title={qualityLeadStats?.note || ''}
      >
        <div style={{ fontSize: 20, fontWeight: 700, color: C.white, lineHeight: '26px' }}>
          ~{qualityLeadStats?.estimatedQLsAtPBORO} Quality Leads
        </div>
        <div style={{ fontSize: 12, color: C.muted, marginTop: 4, lineHeight: '18px' }}>
          do this prep manually today
        </div>
        <div style={{ fontSize: 11, color: C.muted, marginTop: 8, lineHeight: '16px', opacity: 0.7 }}>
          ~{qualityLeadStats?.estimatedFTEEquivalent} FTE equivalent automated across sampled patterns
        </div>
      </div>
    </div>
  )
}
