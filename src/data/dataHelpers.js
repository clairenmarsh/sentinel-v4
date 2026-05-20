import data from './pboroData.json'

export const pboroData = data
export const getPatterns = () => data.defects
export const getStats = () => data.stats
export const getPatternById = (id) => data.defects.find(d => d.id === id)

export function fmtGBP(n) {
  if (n >= 1_000_000) return "£" + (n / 1_000_000).toFixed(1) + "M"
  if (n >= 1000) return "£" + Math.round(n / 1000).toLocaleString() + "K"
  return "£" + n.toLocaleString()
}

export function fmtGBPFull(n) {
  return "£" + n.toLocaleString()
}

export function sortPatterns(list, sortKey) {
  const sorted = [...list]
  switch (sortKey) {
    case 'totalCost':
      return sorted.sort((a, b) => b.cost.totalAnnualExposureGBP - a.cost.totalAnnualExposureGBP)
    case 'recurrence':
      return sorted.sort((a, b) => b.recurrence.countLast12Months - a.recurrence.countLast12Months)
    case 'effectiveness':
      // BIQ view: push closed_loop_not_closed and ineffective to top, then no_action_taken, then effective
      const stateOrder = {
        closed_loop_not_closed: 0,
        ineffective: 1,
        partially_effective: 2,
        approved_not_implemented: 3,
        in_draft_or_review: 4,
        verification_in_progress: 5,
        no_action_taken: 6,
        effective: 7,
      }
      return sorted.sort((a, b) => {
        const diff = (stateOrder[a.effectiveness.state] ?? 6) - (stateOrder[b.effectiveness.state] ?? 6)
        if (diff !== 0) return diff
        return b.cost.totalAnnualExposureGBP - a.cost.totalAnnualExposureGBP
      })
    case 'recentlyRaised':
      return sorted.sort((a, b) => new Date(b.recurrence.lastSeen) - new Date(a.recurrence.lastSeen))
    default:
      return sorted
  }
}

export function filterPatterns(list, filters) {
  let result = list

  // Default source filter
  if (filters.defectSource && filters.defectSource.length > 0) {
    result = result.filter(d => filters.defectSource.includes(d.defectSource))
  }

  // Value stream
  if (filters.valueStream && filters.valueStream.length > 0) {
    result = result.filter(d => filters.valueStream.includes(d.valueStream))
  }

  // Major category
  if (filters.major && filters.major.length > 0) {
    result = result.filter(d => filters.major.includes(d.major))
  }

  // Effectiveness state filter
  if (filters.effectiveness && filters.effectiveness.length > 0) {
    result = result.filter(d => filters.effectiveness.includes(d.effectiveness.state))
  }

  // Action filter for ME
  if (filters.action && filters.action.length > 0) {
    result = result.filter(d => filters.action.includes(d.suggestedNextAction))
  }

  // Recurrence without action filter
  if (filters.recurrentNoAction) {
    result = result.filter(d => d.recurrence.countLast12Months >= 5 && !d.pca.exists)
  }

  // Closed loop not closed
  if (filters.closedLoopNotClosed) {
    result = result.filter(d => d.pca.exists && !d.pca.updatesFMEA)
  }

  // Needs investigation (no PCA)
  if (filters.needsInvestigation) {
    result = result.filter(d => !d.pca.exists)
  }

  // Prior CA didn't hold
  if (filters.priorCAFailed) {
    result = result.filter(d => d.effectiveness.state === 'ineffective' || d.effectiveness.state === 'partially_effective')
  }

  // CA ineffective
  if (filters.caIneffective) {
    result = result.filter(d => d.effectiveness.state === 'ineffective')
  }

  // Tooling tractable for ME
  if (filters.toolingTractable) {
    result = result.filter(d => d.suggestedNextAction === 'flag_ME_tooling')
  }

  // Process change for ME
  if (filters.processChange) {
    result = result.filter(d => d.suggestedNextAction === 'raise_ECR' || d.suggestedNextAction === 'try_different_approach')
  }

  return result
}

// Default source filter applied to all roles
const DEFAULT_SOURCE = ['Internal Failure', 'Pre Service']

export const ROLE_DEFAULTS = {
  QM: {
    sort: 'totalCost',
    filters: { defectSource: DEFAULT_SOURCE },
    label: 'QM View',
    subtitle: 'Adam Peake',
    rowAction: 'Assign to QE',
    filterChips: [
      { key: 'needsAssignment', label: 'Needs assignment', filterKey: 'needsInvestigation' },
    ],
  },
  QE: {
    sort: 'totalCost',
    filters: { defectSource: DEFAULT_SOURCE },
    label: 'QE View',
    subtitle: 'Michael Willis',
    rowAction: 'Investigate',
    filterChips: [
      { key: 'needsInvestigation', label: 'Needs investigation', filterKey: 'needsInvestigation' },
      { key: 'priorCAFailed', label: "Prior CA didn't hold", filterKey: 'priorCAFailed' },
    ],
  },
  BIQ: {
    sort: 'effectiveness',
    filters: { defectSource: DEFAULT_SOURCE },
    label: 'BIQ View',
    subtitle: 'Josh / Inese / Lukasz',
    rowAction: 'Flag for review',
    filterChips: [
      { key: 'caIneffective', label: 'CA ineffective', filterKey: 'caIneffective' },
      { key: 'closedLoopNotClosed', label: 'Closed but FMEA not updated', filterKey: 'closedLoopNotClosed' },
    ],
  },
  ME: {
    sort: 'totalCost',
    filters: { defectSource: DEFAULT_SOURCE, action: ['flag_ME_tooling', 'raise_ECR', 'try_different_approach'] },
    label: 'ME View',
    subtitle: 'Marcus Adams',
    rowAction: 'Build case',
    filterChips: [
      { key: 'toolingTractable', label: 'Tooling-tractable', filterKey: 'toolingTractable' },
      { key: 'processChange', label: 'Process change', filterKey: 'processChange' },
    ],
  },
}

// Unique values for filter dropdowns
export function getUniqueValues(field) {
  const values = new Set(data.defects.map(d => {
    if (field === 'defectSource') return d.defectSource
    if (field === 'valueStream') return d.valueStream
    if (field === 'major') return d.major
    return null
  }).filter(Boolean))
  return [...values].sort()
}

// Action label map
export const ACTION_LABELS = {
  raise_ECR: 'Raise ECR',
  investigate_root_cause: 'Investigate root cause',
  flag_ME_tooling: 'Flag ME tooling',
  monitor_pca_effectiveness: 'Monitor effectiveness',
  try_different_approach: 'Try different approach',
  close_documentation_loop: 'Close doc loop',
  expedite_implementation: 'Expedite implementation',
  progress_to_approval: 'Progress to approval',
}

export const ACTION_DESCRIPTIONS = {
  raise_ECR: 'Raise Engineering Change Request — pattern warrants formal design or process change',
  investigate_root_cause: 'Investigate root cause — insufficient data for ECR; targeted investigation recommended',
  flag_ME_tooling: 'Flag for ME tooling review — likely tooling/fixture related',
  monitor_pca_effectiveness: 'Monitor PCA effectiveness — CA recently implemented, tracking recurrence trend',
  try_different_approach: 'Try a different corrective approach — prior CA was ineffective',
  close_documentation_loop: 'Close documentation loop — update FMEA, Control Plan, Standard Work for existing PCA',
  expedite_implementation: 'Expedite implementation — PCA approved but not yet implemented',
  progress_to_approval: 'Progress PCA to approval — currently in draft/review phase',
}
