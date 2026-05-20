import React from 'react'
import { C } from '../constants/colors'

const LINE_COLOR = '#FF4A07'
const FILL_COLOR = 'rgba(255,74,7,0.15)'

export default function CostTrendSparkline({ data, axis, height = 40, mode = 'compact' }) {
  if (!data || data.length === 0) return null

  const isCompact = mode === 'compact'
  const padLeft = isCompact ? 0 : 32
  const padBottom = isCompact ? 0 : 20
  const padTop = 4
  const padRight = 4

  const chartWidth = 200
  const chartHeight = height
  const totalWidth = chartWidth + padLeft + padRight
  const totalHeight = chartHeight + padTop + padBottom

  const max = Math.max(...data, 1)
  const len = data.length

  const points = data.map((val, i) => {
    const x = padLeft + (len > 1 ? (i / (len - 1)) * chartWidth : chartWidth / 2)
    const y = padTop + chartHeight - (val / max) * chartHeight
    return { x, y }
  })

  const linePath = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ')

  const areaPath = linePath
    + ` L${points[points.length - 1].x.toFixed(1)},${padTop + chartHeight}`
    + ` L${points[0].x.toFixed(1)},${padTop + chartHeight} Z`

  const formatLabel = (label) => {
    if (!label) return ''
    const parts = label.split('-')
    if (parts.length === 2) {
      const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
      const monthIdx = parseInt(parts[1], 10) - 1
      const yearShort = parts[0].slice(2)
      return `${monthNames[monthIdx] || parts[1]} '${yearShort}`
    }
    return label
  }

  return (
    <svg
      viewBox={`0 0 ${totalWidth} ${totalHeight}`}
      style={{ width: '100%', height: isCompact ? height : height + 24, display: 'block' }}
      preserveAspectRatio="none"
    >
      <path d={areaPath} fill={FILL_COLOR} />
      <path d={linePath} fill="none" stroke={LINE_COLOR} strokeWidth={1.5} strokeLinejoin="round" />

      {!isCompact && axis && axis.length > 0 && (
        <>
          {axis.map((label, i) => {
            if (i % 2 !== 0) return null
            const dataIdx = Math.round((i / (axis.length - 1)) * (len - 1))
            const x = padLeft + (len > 1 ? (dataIdx / (len - 1)) * chartWidth : chartWidth / 2)
            return (
              <text
                key={i}
                x={x}
                y={totalHeight - 2}
                textAnchor="middle"
                fill={C.muted}
                fontSize={7}
                fontFamily="system-ui, sans-serif"
              >
                {formatLabel(label)}
              </text>
            )
          })}
          <text
            x={padLeft - 4}
            y={padTop + 6}
            textAnchor="end"
            fill={C.muted}
            fontSize={7}
            fontFamily="system-ui, sans-serif"
          >
            {max}
          </text>
          <text
            x={padLeft - 4}
            y={padTop + chartHeight}
            textAnchor="end"
            fill={C.muted}
            fontSize={7}
            fontFamily="system-ui, sans-serif"
          >
            0
          </text>
        </>
      )}
    </svg>
  )
}
