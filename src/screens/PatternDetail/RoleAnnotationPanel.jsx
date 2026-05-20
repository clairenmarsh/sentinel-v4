import React, { useState, useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { C } from '../../constants/colors'
import { RoleContext } from '../../App'

function Toast({ message, onClose }) {
  return (
    <div style={{
      position: 'fixed',
      bottom: 32,
      left: '50%',
      transform: 'translateX(-50%)',
      backgroundColor: C.cardSolid,
      border: `1px solid ${C.accent}`,
      borderRadius: 8,
      padding: '12px 24px',
      color: C.white,
      fontSize: 14,
      fontWeight: 500,
      zIndex: 9999,
      boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
      cursor: 'pointer',
    }} onClick={onClose}>
      {message}
    </div>
  )
}

function AccentButton({ children, onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        backgroundColor: C.accent,
        color: '#fff',
        border: 'none',
        borderRadius: 6,
        padding: '10px 20px',
        fontSize: 14,
        fontWeight: 600,
        cursor: 'pointer',
      }}
    >
      {children}
    </button>
  )
}

function Label({ children }) {
  return (
    <div style={{
      fontSize: 12,
      fontWeight: 600,
      color: C.muted,
      marginBottom: 6,
      textTransform: 'uppercase',
      letterSpacing: '0.04em',
    }}>
      {children}
    </div>
  )
}

// --- Role-specific forms ---

function QEForm({ pattern, onAction }) {
  const [notes, setNotes] = useState('')
  const [toast, setToast] = useState(null)

  const showToast = (msg) => {
    setToast(msg)
    setTimeout(() => setToast(null), 2500)
  }

  return (
    <>
      <Label>Root Cause Notes</Label>
      <textarea
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        placeholder="Enter root cause analysis notes..."
        style={{
          width: '100%',
          minHeight: 80,
          backgroundColor: C.bgLight,
          border: `1px solid ${C.border}`,
          borderRadius: 6,
          padding: '10px 12px',
          color: C.white,
          fontSize: 13,
          resize: 'vertical',
          marginBottom: 16,
          fontFamily: 'inherit',
          boxSizing: 'border-box',
        }}
      />

      <div style={{ display: 'flex', gap: 12 }}>
        <button
          onClick={() => showToast('Change Request drafted (placeholder)')}
          style={{
            backgroundColor: 'transparent',
            border: `1px solid ${C.accent}`,
            color: C.accent,
            borderRadius: 6,
            padding: '8px 16px',
            fontSize: 13,
            fontWeight: 600,
            cursor: 'pointer',
          }}
        >
          Draft Change Request
        </button>
        <button
          onClick={() => showToast('PCA proposed (placeholder)')}
          style={{
            backgroundColor: 'transparent',
            border: `1px solid ${C.accent}`,
            color: C.accent,
            borderRadius: 6,
            padding: '8px 16px',
            fontSize: 13,
            fontWeight: 600,
            cursor: 'pointer',
          }}
        >
          Propose PCA
        </button>
      </div>

      <div style={{ marginTop: 20, borderTop: `1px solid ${C.borderLight}`, paddingTop: 16 }}>
        <AccentButton onClick={onAction}>
          Open Investigation Case
        </AccentButton>
      </div>

      {toast && <Toast message={toast} onClose={() => setToast(null)} />}
    </>
  )
}

function QMForm({ pattern, onAction }) {
  const [assignee, setAssignee] = useState('Unassigned')
  const [priority, setPriority] = useState('High')
  const [notes, setNotes] = useState('')

  return (
    <>
      <Label>Assign to QE</Label>
      <select
        value={assignee}
        onChange={(e) => setAssignee(e.target.value)}
        style={{
          width: '100%',
          backgroundColor: C.bgLight,
          border: `1px solid ${C.border}`,
          borderRadius: 6,
          padding: '8px 12px',
          color: C.white,
          fontSize: 13,
          marginBottom: 16,
          fontFamily: 'inherit',
        }}
      >
        <option value="Unassigned">Unassigned</option>
        <option value="Michael Willis">Michael Willis</option>
      </select>

      <Label>Priority</Label>
      <div style={{ display: 'flex', gap: 16, marginBottom: 16 }}>
        {['High', 'Medium', 'Low'].map((p) => (
          <label key={p} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, color: C.white, cursor: 'pointer' }}>
            <input
              type="radio"
              name="priority"
              value={p}
              checked={priority === p}
              onChange={() => setPriority(p)}
              style={{ accentColor: C.accent }}
            />
            {p}
          </label>
        ))}
      </div>

      <Label>Notes</Label>
      <textarea
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        placeholder="Manager notes..."
        style={{
          width: '100%',
          minHeight: 60,
          backgroundColor: C.bgLight,
          border: `1px solid ${C.border}`,
          borderRadius: 6,
          padding: '10px 12px',
          color: C.white,
          fontSize: 13,
          resize: 'vertical',
          marginBottom: 16,
          fontFamily: 'inherit',
          boxSizing: 'border-box',
        }}
      />

      <AccentButton onClick={onAction}>
        Assign and Open Case
      </AccentButton>
    </>
  )
}

function BIQForm({ pattern, onAction }) {
  const [status, setStatus] = useState('Active')
  const [reasoning, setReasoning] = useState('')

  return (
    <>
      <Label>Status</Label>
      <select
        value={status}
        onChange={(e) => setStatus(e.target.value)}
        style={{
          width: '100%',
          backgroundColor: C.bgLight,
          border: `1px solid ${C.border}`,
          borderRadius: 6,
          padding: '8px 12px',
          color: C.white,
          fontSize: 13,
          marginBottom: 16,
          fontFamily: 'inherit',
        }}
      >
        <option value="Active">Active</option>
        <option value="Escalate">Escalate</option>
        <option value="Closed-Verified">Closed-Verified</option>
        <option value="Closed-Loop-Not-Closed">Closed-Loop-Not-Closed</option>
      </select>

      <Label>Reasoning</Label>
      <textarea
        value={reasoning}
        onChange={(e) => setReasoning(e.target.value)}
        placeholder="Governance reasoning..."
        style={{
          width: '100%',
          minHeight: 60,
          backgroundColor: C.bgLight,
          border: `1px solid ${C.border}`,
          borderRadius: 6,
          padding: '10px 12px',
          color: C.white,
          fontSize: 13,
          resize: 'vertical',
          marginBottom: 16,
          fontFamily: 'inherit',
          boxSizing: 'border-box',
        }}
      />

      <AccentButton onClick={onAction}>
        Flag for Next Governance Review
      </AccentButton>
    </>
  )
}

function MEForm({ pattern, onAction }) {
  const [tractability, setTractability] = useState('Medium')
  const [prerequisites, setPrerequisites] = useState('Tooling capacity; capex approval')
  const [capacity, setCapacity] = useState('0.5')
  const [targetDate, setTargetDate] = useState('')

  return (
    <>
      <Label>Tractability</Label>
      <div style={{ display: 'flex', gap: 16, marginBottom: 16 }}>
        {['High', 'Medium', 'Low'].map((t) => (
          <label key={t} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, color: C.white, cursor: 'pointer' }}>
            <input
              type="radio"
              name="tractability"
              value={t}
              checked={tractability === t}
              onChange={() => setTractability(t)}
              style={{ accentColor: C.accent }}
            />
            {t}
          </label>
        ))}
      </div>

      <Label>Prerequisites</Label>
      <textarea
        value={prerequisites}
        onChange={(e) => setPrerequisites(e.target.value)}
        style={{
          width: '100%',
          minHeight: 50,
          backgroundColor: C.bgLight,
          border: `1px solid ${C.border}`,
          borderRadius: 6,
          padding: '10px 12px',
          color: C.white,
          fontSize: 13,
          resize: 'vertical',
          marginBottom: 16,
          fontFamily: 'inherit',
          boxSizing: 'border-box',
        }}
      />

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
        <div>
          <Label>Capacity Required (FTE)</Label>
          <input
            type="number"
            value={capacity}
            onChange={(e) => setCapacity(e.target.value)}
            step="0.1"
            min="0"
            style={{
              width: '100%',
              backgroundColor: C.bgLight,
              border: `1px solid ${C.border}`,
              borderRadius: 6,
              padding: '8px 12px',
              color: C.white,
              fontSize: 13,
              fontFamily: 'inherit',
              boxSizing: 'border-box',
            }}
          />
        </div>
        <div>
          <Label>Target Start Date</Label>
          <input
            type="text"
            value={targetDate}
            onChange={(e) => setTargetDate(e.target.value)}
            placeholder="e.g. 2026-07-01"
            style={{
              width: '100%',
              backgroundColor: C.bgLight,
              border: `1px solid ${C.border}`,
              borderRadius: 6,
              padding: '8px 12px',
              color: C.white,
              fontSize: 13,
              fontFamily: 'inherit',
              boxSizing: 'border-box',
            }}
          />
        </div>
      </div>

      <AccentButton onClick={onAction}>
        Build Funding Case
      </AccentButton>
    </>
  )
}

// --- Main panel ---

export default function RoleAnnotationPanel({ pattern }) {
  const { role } = useContext(RoleContext)
  const navigate = useNavigate()

  const handleAction = () => {
    navigate(`/pattern/${pattern.id}/case`)
  }

  const roleLabels = {
    QE: 'QE — Michael Willis',
    QM: 'QM — Adam Peake',
    BIQ: 'BIQ — Josh / Inese / Lukasz',
    ME: 'ME — Marcus Adams',
  }

  return (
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
        marginBottom: 4,
      }}>
        Role Actions
      </div>
      <div style={{
        fontSize: 12,
        color: C.muted,
        marginBottom: 18,
      }}>
        {roleLabels[role] || role}
      </div>

      {role === 'QE' && <QEForm pattern={pattern} onAction={handleAction} />}
      {role === 'QM' && <QMForm pattern={pattern} onAction={handleAction} />}
      {role === 'BIQ' && <BIQForm pattern={pattern} onAction={handleAction} />}
      {role === 'ME' && <MEForm pattern={pattern} onAction={handleAction} />}
    </div>
  )
}
