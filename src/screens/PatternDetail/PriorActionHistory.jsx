import React from 'react'
import { C } from '../../constants/colors'

function monthsBetween(dateStr1, dateStr2) {
  if (!dateStr1 || !dateStr2) return null
  const d1 = new Date(dateStr1)
  const d2 = new Date(dateStr2)
  const months = (d2.getFullYear() - d1.getFullYear()) * 12 + (d2.getMonth() - d1.getMonth())
  return Math.max(1, Math.abs(months))
}

function formatDate(dateStr) {
  if (!dateStr) return 'N/A'
  const d = new Date(dateStr)
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
}

function CardWrapper({ bgTint, borderColor, children }) {
  return (
    <div style={{
      backgroundColor: bgTint,
      border: `1px solid ${borderColor}`,
      borderRadius: 8,
      padding: '20px 24px',
    }}>
      {children}
    </div>
  )
}

function SectionTitle({ children, color }) {
  return (
    <div style={{
      fontSize: 15,
      fontWeight: 700,
      color,
      marginBottom: 14,
    }}>
      {children}
    </div>
  )
}

export default function PriorActionHistory({ effectiveness, pca }) {
  const { state, priorActions = [] } = effectiveness
  const action0 = priorActions[0]

  // --- no_action_taken ---
  if (state === 'no_action_taken') {
    const months = monthsBetween(effectiveness.latestImplementationDate, new Date().toISOString())
    // For no_action_taken we approximate months from the pattern's presence;
    // caller should pass recurrence data if needed but we keep it simple.
    return (
      <CardWrapper
        bgTint="rgba(239,83,80,0.08)"
        borderColor="rgba(239,83,80,0.35)"
      >
        <SectionTitle color={C.red}>Prior Corrective Action</SectionTitle>

        <div style={{
          fontSize: 16,
          fontWeight: 700,
          color: C.red,
          marginBottom: 10,
          lineHeight: '24px',
        }}>
          No prior corrective action has been raised against this pattern.
        </div>

        <div style={{
          fontSize: 13,
          color: C.redLight,
          lineHeight: '20px',
        }}>
          This pattern has been recurring with zero investigation or PCA.
        </div>
      </CardWrapper>
    )
  }

  // --- effective ---
  if (state === 'effective' && action0) {
    return (
      <CardWrapper
        bgTint="rgba(76,175,80,0.08)"
        borderColor="rgba(76,175,80,0.35)"
      >
        <SectionTitle color={C.green}>Prior Corrective Action</SectionTitle>

        <div style={{ fontSize: 13, color: C.white, marginBottom: 10 }}>
          <span style={{ fontWeight: 600 }}>PCA #{action0.pcaId}</span>
          {' — '}
          Approved {formatDate(action0.implementationDate)}
          {' — '}
          Implemented {formatDate(action0.implementationDate)}
        </div>

        <div style={{
          display: 'flex',
          gap: 16,
          marginBottom: 12,
          fontSize: 13,
          color: C.white,
        }}>
          <span>
            <span style={{ color: pca.updatesFMEA ? C.green : C.red }}>
              {pca.updatesFMEA ? '✓' : '✗'}
            </span>{' '}FMEA
          </span>
          <span>
            <span style={{ color: pca.updatesControlPlan ? C.green : C.red }}>
              {pca.updatesControlPlan ? '✓' : '✗'}
            </span>{' '}Control Plan
          </span>
          <span>
            <span style={{ color: pca.updatesStandardWork ? C.green : C.red }}>
              {pca.updatesStandardWork ? '✓' : '✗'}
            </span>{' '}Standard Work
          </span>
        </div>

        {action0.details && (
          <div style={{
            fontSize: 13,
            color: C.muted,
            marginBottom: 12,
            fontStyle: 'italic',
          }}>
            {action0.details}
          </div>
        )}

        <div style={{
          fontSize: 13,
          color: C.white,
          marginBottom: 8,
        }}>
          Before: {effectiveness.recurrenceBefore90Days} occurrences
          {' → '}
          After: {effectiveness.recurrenceAfter90Days} occurrences
        </div>

        <div style={{
          fontSize: 15,
          fontWeight: 700,
          color: C.green,
          marginBottom: 12,
        }}>
          {effectiveness.pctReduction}% reduction
        </div>

        <div style={{
          fontSize: 12,
          color: C.greenLight,
          borderTop: `1px solid rgba(76,175,80,0.25)`,
          paddingTop: 10,
          fontStyle: 'italic',
        }}>
          This is what good looks like.
        </div>
      </CardWrapper>
    )
  }

  // --- ineffective ---
  if (state === 'ineffective' && action0) {
    return (
      <CardWrapper
        bgTint="rgba(239,83,80,0.08)"
        borderColor="rgba(239,83,80,0.35)"
      >
        <SectionTitle color={C.red}>Prior Corrective Action</SectionTitle>

        <div style={{ fontSize: 13, color: C.white, marginBottom: 10 }}>
          <span style={{ fontWeight: 600 }}>PCA #{action0.pcaId}</span>
          {' — '}
          Implemented {formatDate(action0.implementationDate)}
        </div>

        {action0.details && (
          <div style={{
            fontSize: 13,
            color: C.muted,
            marginBottom: 12,
            fontStyle: 'italic',
          }}>
            {action0.details}
          </div>
        )}

        <div style={{
          fontSize: 13,
          color: C.white,
          marginBottom: 8,
        }}>
          Before: {effectiveness.recurrenceBefore90Days} occurrences
          {' → '}
          After: {effectiveness.recurrenceAfter90Days} occurrences
        </div>

        <div style={{
          fontSize: 14,
          fontWeight: 700,
          color: C.red,
          marginBottom: 12,
        }}>
          CA didn't hold
        </div>

        <div style={{
          fontSize: 13,
          color: C.redLight,
          lineHeight: '20px',
        }}>
          The current approach has not held. Sentinel suggests: try a different approach.
        </div>
      </CardWrapper>
    )
  }

  // --- closed_loop_not_closed ---
  if (state === 'closed_loop_not_closed') {
    return (
      <CardWrapper
        bgTint="rgba(239,83,80,0.08)"
        borderColor="rgba(239,83,80,0.35)"
      >
        <SectionTitle color={C.red}>Prior Corrective Action</SectionTitle>

        <div style={{ fontSize: 13, color: C.white, marginBottom: 10 }}>
          {action0 && (
            <>
              <span style={{ fontWeight: 600 }}>PCA #{action0.pcaId}</span>
              {' — Approved '}
              {formatDate(action0.implementationDate)}
            </>
          )}
        </div>

        <div style={{
          fontSize: 14,
          fontWeight: 700,
          color: C.red,
          marginBottom: 10,
          lineHeight: '22px',
        }}>
          The CA was marked complete, but FMEA/CP/SW were not updated.
        </div>

        <div style={{
          fontSize: 13,
          color: C.redLight,
          lineHeight: '20px',
        }}>
          The pattern continues to recur &mdash; the loop looks closed. It isn't.
        </div>
      </CardWrapper>
    )
  }

  // --- approved_not_implemented ---
  if (state === 'approved_not_implemented') {
    const days = effectiveness.daysSinceImplementation || 'unknown'
    return (
      <CardWrapper
        bgTint="rgba(255,167,38,0.08)"
        borderColor="rgba(255,167,38,0.35)"
      >
        <SectionTitle color={C.amber}>Prior Corrective Action</SectionTitle>

        <div style={{
          fontSize: 14,
          fontWeight: 700,
          color: C.amber,
          marginBottom: 10,
          lineHeight: '22px',
        }}>
          PCA approved{action0 ? ` ${formatDate(action0.implementationDate)}` : ''} &mdash; {days} days without implementation
        </div>

        <div style={{
          fontSize: 13,
          color: C.muted,
          lineHeight: '20px',
        }}>
          Sentinel suggests: expedite implementation.
        </div>
      </CardWrapper>
    )
  }

  // --- in_draft_or_review ---
  if (state === 'in_draft_or_review') {
    const phase = pca.latestPhase || 'draft/review'
    const days = effectiveness.daysSinceImplementation || 'unknown'
    return (
      <CardWrapper
        bgTint="rgba(66,165,245,0.08)"
        borderColor="rgba(66,165,245,0.35)"
      >
        <SectionTitle color={C.blue}>Prior Corrective Action</SectionTitle>

        <div style={{
          fontSize: 14,
          fontWeight: 600,
          color: C.blue,
          lineHeight: '22px',
        }}>
          PCA in {phase} &mdash; raised {days} days ago
        </div>
      </CardWrapper>
    )
  }

  // --- verification_in_progress ---
  if (state === 'verification_in_progress') {
    const days = effectiveness.daysSinceImplementation || 0
    return (
      <CardWrapper
        bgTint="rgba(66,165,245,0.08)"
        borderColor="rgba(66,165,245,0.35)"
      >
        <SectionTitle color={C.blue}>Prior Corrective Action</SectionTitle>

        <div style={{
          fontSize: 14,
          fontWeight: 600,
          color: C.blue,
          marginBottom: 8,
          lineHeight: '22px',
        }}>
          Implemented {days} days ago
        </div>

        <div style={{
          fontSize: 13,
          color: C.muted,
        }}>
          Effectiveness evaluable after Day 90.
        </div>
      </CardWrapper>
    )
  }

  // Fallback
  return (
    <CardWrapper bgTint={C.card} borderColor={C.border}>
      <SectionTitle color={C.muted}>Prior Corrective Action</SectionTitle>
      <div style={{ fontSize: 13, color: C.muted }}>
        State: {state}
      </div>
    </CardWrapper>
  )
}
