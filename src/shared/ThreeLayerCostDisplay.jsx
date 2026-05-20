import React, { useState } from 'react'
import { C } from '../constants/colors'
import { fmtGBPFull } from '../data/dataHelpers'
import ConfidenceIndicator from './ConfidenceIndicator'

export default function ThreeLayerCostDisplay({ cost, compact = true }) {
  const [showMethodology, setShowMethodology] = useState(false)

  if (!cost) return null

  const {
    trackedCOPQ_GBP = 0,
    internalReworkAnnualGBP = 0,
    capWarrantyAnnualGBP = 0,
    totalAnnualExposureGBP = 0,
    confidence,
    methodology,
  } = cost

  if (compact) {
    return (
      <div style={{ fontSize: 11, lineHeight: '18px' }}>
        <div style={{
          color: C.muted,
          textDecoration: trackedCOPQ_GBP === 0 ? 'line-through' : 'none',
          opacity: trackedCOPQ_GBP === 0 ? 0.5 : 1,
        }}>
          Tracked in ETQ: {fmtGBPFull(trackedCOPQ_GBP)}
        </div>
        <div style={{ color: C.muted }}>
          Internal rework: {fmtGBPFull(internalReworkAnnualGBP)}/yr
        </div>
        <div style={{ color: C.muted }}>
          CAP warranty: {fmtGBPFull(capWarrantyAnnualGBP)}/yr
        </div>
        <div style={{ color: C.accent, fontWeight: 700 }}>
          TOTAL: {fmtGBPFull(totalAnnualExposureGBP)}/yr
        </div>
      </div>
    )
  }

  return (
    <div style={{ fontSize: 13, lineHeight: '22px' }}>
      <div style={{
        marginBottom: 12,
        padding: '8px 12px',
        backgroundColor: 'rgba(255,74,7,0.08)',
        borderRadius: 4,
        borderLeft: `3px solid ${C.accent}`,
      }}>
        <div style={{ color: C.accent, fontWeight: 700, fontSize: 16 }}>
          TOTAL: {fmtGBPFull(totalAnnualExposureGBP)}/yr
        </div>
        {confidence && (
          <div style={{ marginTop: 4 }}>
            <ConfidenceIndicator level={confidence} />
          </div>
        )}
      </div>

      <div style={{ marginBottom: 10 }}>
        <div style={{
          color: C.white,
          fontWeight: 600,
          textDecoration: trackedCOPQ_GBP === 0 ? 'line-through' : 'none',
          opacity: trackedCOPQ_GBP === 0 ? 0.5 : 1,
        }}>
          Layer 1 — Tracked COPQ: {fmtGBPFull(trackedCOPQ_GBP)}
        </div>
        {methodology?.trackedCOPQ && (
          <div style={{ color: C.muted, fontStyle: 'italic', fontSize: 11 }}>
            {methodology.trackedCOPQ}
          </div>
        )}
      </div>

      <div style={{ marginBottom: 10 }}>
        <div style={{ color: C.white, fontWeight: 600 }}>
          Layer 2 — Internal rework: {fmtGBPFull(internalReworkAnnualGBP)}/yr
        </div>
        {methodology?.internalRework && (
          <div style={{ color: C.muted, fontStyle: 'italic', fontSize: 11 }}>
            {methodology.internalRework}
          </div>
        )}
      </div>

      <div style={{ marginBottom: 10 }}>
        <div style={{ color: C.white, fontWeight: 600 }}>
          Layer 3 — CAP warranty: {fmtGBPFull(capWarrantyAnnualGBP)}/yr
        </div>
        {methodology?.capWarranty && (
          <div style={{ color: C.muted, fontStyle: 'italic', fontSize: 11 }}>
            {methodology.capWarranty}
          </div>
        )}
      </div>

      <div
        style={{
          marginTop: 8,
          color: C.blue,
          fontSize: 11,
          cursor: 'pointer',
          userSelect: 'none',
        }}
        onClick={() => setShowMethodology(v => !v)}
      >
        {showMethodology ? '- Hide calculation details' : '+ How we calculated this'}
      </div>
      {showMethodology && (
        <div style={{
          marginTop: 8,
          padding: '8px 12px',
          backgroundColor: 'rgba(36,53,80,0.5)',
          borderRadius: 4,
          color: C.muted,
          fontSize: 11,
          lineHeight: '18px',
        }}>
          <div>
            <strong style={{ color: C.white }}>Layer 1:</strong> Direct ETQ scrap/rework cost codes summed from NCR data.
          </div>
          <div style={{ marginTop: 4 }}>
            <strong style={{ color: C.white }}>Layer 2:</strong> Estimated from cycle time x labour rate x defect frequency, annualised.
          </div>
          <div style={{ marginTop: 4 }}>
            <strong style={{ color: C.white }}>Layer 3:</strong> Warranty claims and CAP credits attributed to this defect pattern.
          </div>
        </div>
      )}
    </div>
  )
}
