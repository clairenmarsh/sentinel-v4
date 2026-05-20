import { useState, createContext } from 'react'
import { Routes, Route } from 'react-router-dom'
import PatternIntelligence from './screens/PatternIntelligence/PatternIntelligence'
import PatternDetail from './screens/PatternDetail/PatternDetail'
import GeneratedCaseView from './screens/PatternDetail/GeneratedCaseView'
import { s } from './constants/styles'
import { C } from './constants/colors'

export const RoleContext = createContext({ role: 'QE', setRole: () => {} })

function App() {
  const [role, setRole] = useState('QE')

  return (
    <RoleContext.Provider value={{ role, setRole }}>
      <div style={s.app}>
        <div style={s.topBar}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 8, height: 8, borderRadius: '50%', background: C.accent }} />
            <span style={{ fontSize: 13, fontWeight: 700, color: C.white, letterSpacing: '0.04em' }}>
              SENTINEL
            </span>
            <span style={{ fontSize: 11, color: C.muted, marginLeft: 4 }}>
              Peterborough Engine Quality
            </span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span style={{ fontSize: 10, color: C.muted }}>
              Connected via Sentinel · NCM ETQ · 12 months
            </span>
            <span style={{
              background: "rgba(255,74,7,0.15)",
              border: `1px solid ${C.accent}`,
              color: C.accent,
              fontSize: 10,
              fontWeight: 700,
              letterSpacing: "0.06em",
              padding: "3px 8px",
              borderRadius: 3
            }}>
              PROTOTYPE v4
            </span>
          </div>
        </div>
        <div style={s.content}>
          <Routes>
            <Route path="/" element={<PatternIntelligence />} />
            <Route path="/pattern/:id" element={<PatternDetail />} />
            <Route path="/pattern/:id/case" element={<GeneratedCaseView />} />
          </Routes>
        </div>
      </div>
    </RoleContext.Provider>
  )
}

export default App
