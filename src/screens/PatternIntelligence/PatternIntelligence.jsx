import React, { useState, useEffect, useContext, useMemo } from 'react'
import { C } from '../../constants/colors'
import { s } from '../../constants/styles'
import { getPatterns, getStats, fmtGBP, sortPatterns, filterPatterns, ROLE_DEFAULTS } from '../../data/dataHelpers'
import { RoleContext } from '../../App'
import StatsRibbon from './StatsRibbon'
import RoleFilterBar from './RoleFilterBar'
import SortSelector from './SortSelector'
import PatternRow from './PatternRow'

export default function PatternIntelligence() {
  const { role } = useContext(RoleContext)
  const defaults = ROLE_DEFAULTS[role]

  const [sortBy, setSortBy] = useState(defaults.sort)
  const [filters, setFilters] = useState({ ...defaults.filters })
  const [roleFilters, setRoleFilters] = useState({})

  // Reset when role changes
  useEffect(() => {
    const d = ROLE_DEFAULTS[role]
    setSortBy(d.sort)
    setFilters({ ...d.filters })
    setRoleFilters({})
  }, [role])

  const allPatterns = useMemo(() => getPatterns(), [])
  const stats = useMemo(() => getStats(), [])

  const combinedFilters = useMemo(() => ({
    ...filters,
    ...roleFilters,
  }), [filters, roleFilters])

  const filtered = useMemo(() => filterPatterns(allPatterns, combinedFilters), [allPatterns, combinedFilters])
  const sorted = useMemo(() => sortPatterns(filtered, sortBy), [filtered, sortBy])

  const totalExposure = useMemo(
    () => sorted.reduce((sum, p) => sum + (p.cost?.totalAnnualExposureGBP || 0), 0),
    [sorted]
  )

  const handleFilterRecurrentNoAction = () => {
    setRoleFilters(prev => ({
      ...prev,
      recurrentNoAction: !prev.recurrentNoAction,
      closedLoopNotClosed: false,
    }))
  }

  const handleFilterClosedLoop = () => {
    setRoleFilters(prev => ({
      ...prev,
      closedLoopNotClosed: !prev.closedLoopNotClosed,
      recurrentNoAction: false,
    }))
  }

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }}>
      {/* Header */}
      <div style={{ padding: '20px 24px 0', flexShrink: 0 }}>
        <h1 style={{ fontSize: 18, fontWeight: 700, color: C.white, margin: 0, lineHeight: '24px' }}>
          Pattern Intelligence — Peterborough Engine Quality
        </h1>
        <div style={{ fontSize: 12, color: C.muted, marginTop: 4, lineHeight: '18px' }}>
          {stats.totalNCMRsLast12Months?.toLocaleString()} NCMRs analysed across {stats.distinctDefectPatterns?.toLocaleString()} distinct patterns
          {' '}&middot; {stats.dataCoveragePeriod?.months}-month window
          {' '}&middot; {ROLE_DEFAULTS[role].label} ({ROLE_DEFAULTS[role].subtitle})
        </div>
      </div>

      {/* Stats ribbon */}
      <div style={{ padding: '16px 24px 0', flexShrink: 0 }}>
        <StatsRibbon
          stats={stats}
          onFilterRecurrentNoAction={handleFilterRecurrentNoAction}
          onFilterClosedLoop={handleFilterClosedLoop}
          recurrentNoActionActive={!!roleFilters.recurrentNoAction}
          closedLoopActive={!!roleFilters.closedLoopNotClosed}
        />
      </div>

      {/* Role filter bar */}
      <div style={{ padding: '12px 24px 0', flexShrink: 0 }}>
        <RoleFilterBar
          filters={filters}
          onFiltersChange={setFilters}
          roleFilters={roleFilters}
          onRoleFiltersChange={setRoleFilters}
        />
      </div>

      {/* Sort row */}
      <div style={{
        padding: '12px 24px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexShrink: 0,
      }}>
        <div style={{ fontSize: 12, color: C.muted }}>
          <span style={{ color: C.white, fontWeight: 600 }}>{sorted.length}</span> patterns
          {' '}&middot; {fmtGBP(totalExposure)} total annual exposure
        </div>
        <SortSelector sortBy={sortBy} onChange={setSortBy} />
      </div>

      {/* Scrollable pattern list */}
      <div style={{ flex: 1, overflow: 'auto', padding: '0 24px 24px', minHeight: 0 }}>
        {sorted.map((pattern, i) => (
          <PatternRow
            key={pattern.id}
            pattern={pattern}
            rank={i + 1}
            role={role}
          />
        ))}
        {sorted.length === 0 && (
          <div style={{
            textAlign: 'center',
            padding: 40,
            color: C.muted,
            fontSize: 13,
          }}>
            No patterns match the current filters.
          </div>
        )}
      </div>
    </div>
  )
}
