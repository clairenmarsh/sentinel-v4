import React from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { C } from '../../constants/colors'
import { getPatternById } from '../../data/dataHelpers'
import SummarySection from './SummarySection'
import AutoPreparedSurface from './AutoPreparedSurface'
import RecurrenceCostSection from './RecurrenceCostSection'
import PriorActionHistory from './PriorActionHistory'
import SuggestedActionPanel from './SuggestedActionPanel'
import RoleAnnotationPanel from './RoleAnnotationPanel'

export default function PatternDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const pattern = getPatternById(id)

  if (!pattern) {
    return (
      <div style={{
        minHeight: '100vh',
        backgroundColor: C.bg,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        color: C.white,
        fontFamily: 'system-ui, -apple-system, sans-serif',
      }}>
        <div style={{ fontSize: 18, fontWeight: 600, marginBottom: 12 }}>
          Pattern not found
        </div>
        <div style={{ color: C.muted, fontSize: 14, marginBottom: 24 }}>
          No pattern exists with ID "{id}"
        </div>
        <button
          onClick={() => navigate(-1)}
          style={{
            background: 'none',
            border: `1px solid ${C.border}`,
            color: C.accent,
            padding: '8px 20px',
            borderRadius: 6,
            cursor: 'pointer',
            fontSize: 14,
          }}
        >
          Back to list
        </button>
      </div>
    )
  }

  return (
    <div style={{
      flex: 1,
      width: '100%',
      overflow: 'auto',
      backgroundColor: C.bg,
      fontFamily: 'system-ui, -apple-system, sans-serif',
      color: C.white,
    }}>
      <div style={{
        maxWidth: 960,
        margin: '0 auto',
        padding: '24px 20px 60px',
      }}>
        <button
          onClick={() => navigate(-1)}
          style={{
            background: 'none',
            border: 'none',
            color: C.accent,
            fontSize: 14,
            cursor: 'pointer',
            padding: '4px 0',
            marginBottom: 20,
            fontWeight: 500,
          }}
        >
          &larr; Back to list
        </button>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <SummarySection pattern={pattern} />
          <AutoPreparedSurface autoPrepared={pattern.autoPrepared} />
          <RecurrenceCostSection pattern={pattern} />
          <PriorActionHistory
            effectiveness={pattern.effectiveness}
            pca={pattern.pca}
          />
          <SuggestedActionPanel pattern={pattern} />
          <RoleAnnotationPanel pattern={pattern} />
        </div>
      </div>
    </div>
  )
}
