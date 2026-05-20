import React from 'react'
import { C } from '../constants/colors'

export default function RecurrenceFlag({ count, windowMonths = 12 }) {
  if (count == null) return null

  const isHigh = count >= 100
  const style = {
    fontSize: 12,
    color: isHigh ? C.accent : C.muted,
    fontWeight: isHigh ? 700 : 400,
    lineHeight: '18px',
  }

  return (
    <span style={style}>
      {'↻'} {count} occurrences in {windowMonths} months
    </span>
  )
}
