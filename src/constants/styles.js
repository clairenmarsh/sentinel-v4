import { C } from './colors'

export const s = {
  app: { height: "100vh", background: C.bg, fontFamily: "'Inter', system-ui, sans-serif", color: C.white, display: "flex", flexDirection: "column", position: "relative", overflow: "hidden" },
  topBar: { display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 24px", borderBottom: `1px solid ${C.border}`, background: C.bg, flexShrink: 0 },
  sysName: { fontSize: 13, fontWeight: 600, letterSpacing: "0.04em", color: C.white },
  badge: { background: "rgba(255,74,7,0.15)", border: `1px solid ${C.accent}`, color: C.accent, fontSize: 10, fontWeight: 700, letterSpacing: "0.06em", padding: "3px 8px", borderRadius: 3 },
  content: { flex: 1, overflow: "auto", display: "flex", minHeight: 0 },
  card: (extra) => ({ background: C.card, border: `1px solid ${C.border}`, borderRadius: 8, padding: "16px 18px", backdropFilter: 'blur(8px)', ...extra }),
  label: { fontSize: 10, fontWeight: 700, color: C.muted, letterSpacing: "0.08em", textTransform: "uppercase" },
  input: { width: "100%", background: "rgba(14,30,50,0.8)", border: `1px solid ${C.border}`, borderRadius: 4, padding: "8px 10px", color: C.white, fontSize: 12, outline: "none", boxSizing: "border-box" },
  select: { width: "100%", background: "rgba(14,30,50,0.8)", border: `1px solid ${C.border}`, borderRadius: 4, padding: "8px 10px", color: C.white, fontSize: 12, outline: "none", boxSizing: "border-box", appearance: "none", cursor: "pointer" },
}
