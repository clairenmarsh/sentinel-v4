import React, { useContext, useMemo } from 'react'
import { C } from '../../constants/colors'
import { ROLE_DEFAULTS, getUniqueValues } from '../../data/dataHelpers'
import { RoleContext } from '../../App'
import FilterChip from '../../shared/FilterChip'

const ROLES = ['QM', 'QE', 'BIQ', 'ME']

const DEFAULT_SOURCES = ['Internal Failure', 'Pre Service']
const ALL_SOURCES = ['Internal Failure', 'Pre Service', 'Incoming Material', 'Service']

export default function RoleFilterBar({ filters, onFiltersChange, roleFilters, onRoleFiltersChange }) {
  const { role, setRole } = useContext(RoleContext)
  const roleDefaults = ROLE_DEFAULTS[role]

  const valueStreams = useMemo(() => getUniqueValues('valueStream'), [])

  const handleRoleClick = (r) => {
    setRole(r)
  }

  const toggleRoleFilter = (filterKey) => {
    onRoleFiltersChange(prev => ({
      ...prev,
      [filterKey]: !prev[filterKey],
    }))
  }

  const toggleDefectSource = (source) => {
    const current = filters.defectSource || []
    const next = current.includes(source)
      ? current.filter(s => s !== source)
      : [...current, source]
    onFiltersChange(prev => ({ ...prev, defectSource: next }))
  }

  const toggleValueStream = (vs) => {
    const current = filters.valueStream || []
    const next = current.includes(vs)
      ? current.filter(v => v !== vs)
      : [...current, vs]
    onFiltersChange(prev => ({ ...prev, valueStream: next }))
  }

  return (
    <div>
      {/* Role pills */}
      <div style={{ display: 'flex', gap: 6, marginBottom: 10 }}>
        {ROLES.map(r => (
          <button
            key={r}
            onClick={() => handleRoleClick(r)}
            style={{
              padding: '5px 16px',
              borderRadius: 4,
              fontSize: 12,
              fontWeight: 600,
              cursor: 'pointer',
              border: 'none',
              background: r === role ? C.accent : 'rgba(36,53,80,0.5)',
              color: r === role ? '#fff' : C.muted,
              transition: 'background 0.15s',
            }}
          >
            {ROLE_DEFAULTS[r].label}
          </button>
        ))}
      </div>

      {/* Role-specific filter chips */}
      {roleDefaults.filterChips.length > 0 && (
        <div style={{ display: 'flex', gap: 6, marginBottom: 10, flexWrap: 'wrap' }}>
          {roleDefaults.filterChips.map(chip => (
            <FilterChip
              key={chip.key}
              label={chip.label}
              active={!!roleFilters[chip.filterKey]}
              onClick={() => toggleRoleFilter(chip.filterKey)}
            />
          ))}
        </div>
      )}

      {/* General filter chips: defect source */}
      <div style={{ display: 'flex', gap: 6, marginBottom: 8, flexWrap: 'wrap', alignItems: 'center' }}>
        <span style={{ fontSize: 10, fontWeight: 700, color: C.muted, letterSpacing: '0.06em', textTransform: 'uppercase', marginRight: 4 }}>
          Source
        </span>
        {ALL_SOURCES.map(source => (
          <FilterChip
            key={source}
            label={source}
            active={(filters.defectSource || []).includes(source)}
            onClick={() => toggleDefectSource(source)}
          />
        ))}
      </div>

      {/* Value stream chips (scrollable) */}
      <div style={{ display: 'flex', gap: 6, alignItems: 'center', overflowX: 'auto', paddingBottom: 4 }}>
        <span style={{ fontSize: 10, fontWeight: 700, color: C.muted, letterSpacing: '0.06em', textTransform: 'uppercase', marginRight: 4, flexShrink: 0 }}>
          Value Stream
        </span>
        {valueStreams.map(vs => (
          <FilterChip
            key={vs}
            label={vs}
            active={(filters.valueStream || []).includes(vs)}
            onClick={() => toggleValueStream(vs)}
          />
        ))}
      </div>
    </div>
  )
}
