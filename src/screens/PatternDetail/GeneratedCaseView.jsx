import { useParams } from 'react-router-dom'
import { useContext } from 'react'
import { RoleContext } from '../../App'
import { getPatternById, fmtGBPFull, ACTION_LABELS, ACTION_DESCRIPTIONS } from '../../data/dataHelpers'

const ROLE_DESTINATIONS = {
  ME: 'Recommended for PEM 900 Series biweekly review',
  BIQ: 'BIQ Monday review',
  QE: 'Submitted to QM for prioritization',
  QM: 'Distributed to QE team',
}

const ROLE_FORUMS = {
  ME: 'PEM 900 Review',
  BIQ: 'BIQ Monday Review',
  QE: 'QM Prioritization',
  QM: 'QE Team',
}

function effectivenessText(eff) {
  switch (eff.state) {
    case 'effective':
      return `Prior corrective action effective. ${eff.pctReduction ?? 0}% reduction in recurrence observed.`
    case 'ineffective':
      return 'Prior corrective action was ineffective — defect recurrence continued or increased after implementation.'
    case 'partially_effective':
      return `Prior corrective action partially effective. ${eff.pctReduction ?? 0}% reduction, but defect continues to recur.`
    case 'no_action_taken':
      return 'No permanent corrective action has been raised against this pattern.'
    case 'in_draft_or_review':
      return 'A corrective action is currently in draft or under review.'
    case 'approved_not_implemented':
      return 'Corrective action has been approved but is not yet implemented.'
    case 'verification_in_progress':
      return 'Corrective action implemented; verification of effectiveness is in progress.'
    case 'closed_loop_not_closed':
      return 'PCA exists and is marked approved, but FMEA / Control Plan / Standard Work have not been updated — closed loop not closed.'
    default:
      return 'Status unknown.'
  }
}

const styles = {
  page: {
    background: '#F5F5F5',
    color: '#222',
    minHeight: '100vh',
    width: '100%',
    padding: '40px 48px',
    fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
    fontSize: 13,
    lineHeight: 1.6,
  },
  header: {
    borderBottom: '2px solid #333',
    paddingBottom: 12,
    marginBottom: 28,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 700,
    color: '#111',
    letterSpacing: '0.02em',
  },
  headerSub: {
    fontSize: 11,
    color: '#666',
    marginTop: 4,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: 700,
    color: '#444',
    textTransform: 'uppercase',
    letterSpacing: '0.06em',
    marginBottom: 8,
    borderBottom: '1px solid #DDD',
    paddingBottom: 4,
  },
  row: {
    display: 'flex',
    gap: 24,
    marginBottom: 4,
  },
  label: {
    fontSize: 11,
    color: '#888',
    width: 140,
    flexShrink: 0,
  },
  value: {
    fontSize: 13,
    color: '#222',
    fontWeight: 500,
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    marginTop: 4,
  },
  td: {
    padding: '6px 12px',
    fontSize: 12,
    borderBottom: '1px solid #E0E0E0',
    color: '#333',
  },
  tdLabel: {
    padding: '6px 12px',
    fontSize: 12,
    borderBottom: '1px solid #E0E0E0',
    color: '#666',
    width: 200,
  },
  tdTotal: {
    padding: '8px 12px',
    fontSize: 13,
    fontWeight: 700,
    borderTop: '2px solid #333',
    color: '#111',
  },
  footer: {
    marginTop: 32,
    paddingTop: 16,
    borderTop: '1px solid #CCC',
  },
  footerDestination: {
    fontSize: 12,
    color: '#555',
    fontStyle: 'italic',
    marginBottom: 16,
  },
  button: {
    padding: '8px 20px',
    fontSize: 12,
    fontWeight: 600,
    border: '1px solid #333',
    borderRadius: 4,
    background: '#fff',
    color: '#333',
    cursor: 'pointer',
    marginRight: 12,
  },
}

export default function GeneratedCaseView() {
  const { id } = useParams()
  const { role } = useContext(RoleContext)
  const pattern = getPatternById(id)

  if (!pattern) {
    return (
      <div style={styles.page}>
        <p>Pattern not found: {id}</p>
      </div>
    )
  }

  const today = new Date().toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })

  const destination = ROLE_DESTINATIONS[role] || ROLE_DESTINATIONS.QE
  const forum = ROLE_FORUMS[role] || ROLE_FORUMS.QE

  return (
    <div style={styles.page}>
      {/* Header */}
      <div style={styles.header}>
        <div style={styles.headerTitle}>Sentinel — Pattern Case</div>
        <div style={styles.headerSub}>
          {pattern.id} &middot; Generated {today}
        </div>
      </div>

      {/* Pattern Summary */}
      <div style={styles.section}>
        <div style={styles.sectionTitle}>Pattern Summary</div>
        <div style={styles.row}>
          <span style={styles.label}>Part #</span>
          <span style={styles.value}>{pattern.partNumber}</span>
        </div>
        <div style={styles.row}>
          <span style={styles.label}>Description</span>
          <span style={styles.value}>{pattern.partDescription}</span>
        </div>
        <div style={styles.row}>
          <span style={styles.label}>Taxonomy</span>
          <span style={styles.value}>
            {pattern.major} &rarr; {pattern.minor} &rarr; {pattern.failure}
          </span>
        </div>
        <div style={styles.row}>
          <span style={styles.label}>Defect Source</span>
          <span style={styles.value}>{pattern.defectSource}</span>
        </div>
        <div style={styles.row}>
          <span style={styles.label}>Value Stream</span>
          <span style={styles.value}>{pattern.valueStream}</span>
        </div>
        <div style={styles.row}>
          <span style={styles.label}>Op Station</span>
          <span style={styles.value}>{pattern.opStation}</span>
        </div>
      </div>

      {/* Cost Case */}
      <div style={styles.section}>
        <div style={styles.sectionTitle}>Cost Case</div>
        <table style={styles.table}>
          <tbody>
            <tr>
              <td style={styles.tdLabel}>Tracked in ETQ</td>
              <td style={styles.td}>{fmtGBPFull(pattern.cost.trackedCOPQ_GBP)}</td>
            </tr>
            <tr>
              <td style={styles.tdLabel}>Internal rework</td>
              <td style={styles.td}>{fmtGBPFull(pattern.cost.internalReworkAnnualGBP)}/yr</td>
            </tr>
            <tr>
              <td style={styles.tdLabel}>CAP warranty</td>
              <td style={styles.td}>{fmtGBPFull(pattern.cost.capWarrantyAnnualGBP)}/yr</td>
            </tr>
            <tr>
              <td style={styles.tdTotal}>TOTAL</td>
              <td style={styles.tdTotal}>{fmtGBPFull(pattern.cost.totalAnnualExposureGBP)}/yr</td>
            </tr>
            <tr>
              <td style={styles.tdLabel}>6-month forward</td>
              <td style={styles.td}>{fmtGBPFull(pattern.cost.totalForward6moGBP)}</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Recurrence */}
      <div style={styles.section}>
        <div style={styles.sectionTitle}>Recurrence</div>
        <div style={styles.row}>
          <span style={styles.label}>Count (12 months)</span>
          <span style={styles.value}>{pattern.recurrence.countLast12Months}</span>
        </div>
        <div style={styles.row}>
          <span style={styles.label}>First seen</span>
          <span style={styles.value}>{pattern.recurrence.firstSeen}</span>
        </div>
        <div style={styles.row}>
          <span style={styles.label}>Last seen</span>
          <span style={styles.value}>{pattern.recurrence.lastSeen}</span>
        </div>
      </div>

      {/* Prior Action History */}
      <div style={styles.section}>
        <div style={styles.sectionTitle}>Prior Action History</div>
        <p style={{ fontSize: 12, color: '#444', lineHeight: 1.6 }}>
          {effectivenessText(pattern.effectiveness)}
        </p>
      </div>

      {/* Suggested Action */}
      <div style={styles.section}>
        <div style={styles.sectionTitle}>Suggested Action</div>
        <div style={{ fontSize: 13, fontWeight: 600, color: '#111', marginBottom: 4 }}>
          {ACTION_LABELS[pattern.suggestedNextAction] || pattern.suggestedNextAction}
        </div>
        <p style={{ fontSize: 12, color: '#444', lineHeight: 1.6 }}>
          {ACTION_DESCRIPTIONS[pattern.suggestedNextAction] || ''}
        </p>
      </div>

      {/* Footer */}
      <div style={styles.footer}>
        <div style={styles.footerDestination}>{destination}</div>
        <button
          style={styles.button}
          onClick={() => alert(`This would send the case to ${forum}. Feature not yet connected.`)}
        >
          Send to {forum}
        </button>
        <button
          style={styles.button}
          onClick={() => alert('PDF export is not yet connected in this prototype.')}
        >
          Copy as PDF
        </button>
      </div>
    </div>
  )
}
