import React from 'react'
import { C } from '../../constants/colors'
import CostTrendSparkline from '../../shared/CostTrendSparkline'
import ThreeLayerCostDisplay from '../../shared/ThreeLayerCostDisplay'

export default function RecurrenceCostSection({ pattern }) {
  const { recurrence, cost } = pattern

  const formatDate = (dateStr) => {
    if (!dateStr) return 'N/A'
    const d = new Date(dateStr)
    return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
  }

  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 20,
    }}>
      {/* Left - Recurrence */}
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
          Recurrence Trend
        </div>

        <div style={{ marginBottom: 14 }}>
          <CostTrendSparkline
            data={recurrence.monthlyTrend}
            axis={recurrence.monthsAxis}
            height={160}
            mode="full"
          />
        </div>

        <div style={{
          fontSize: 16,
          fontWeight: 700,
          color: C.accent,
          marginBottom: 6,
        }}>
          &#8635; {recurrence.countLast12Months} occurrences in 12 months
        </div>

        <div style={{ fontSize: 12, color: C.muted }}>
          First seen {formatDate(recurrence.firstSeen)} &mdash; most recent {formatDate(recurrence.lastSeen)}
        </div>
      </div>

      {/* Right - Cost */}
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
          Cost Exposure
        </div>

        <ThreeLayerCostDisplay cost={cost} compact={false} />
      </div>
    </div>
  )
}
