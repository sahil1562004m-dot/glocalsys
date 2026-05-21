const stats = [
  { label: "Total Regions", value: "6", sub: "4 live", color: "#00D4FF" },
  { label: "Languages", value: "10", sub: "active", color: "#7B61FF" },
  { label: "Avg Coverage", value: "73%", sub: "+3% this week", color: "#2ECC71" },
  { label: "Source Strings", value: "4,820", sub: "4 new today", color: "#FFB347" },
  { label: "Deployments", value: "30", sub: "this month", color: "#FF6B6B" },
];

const regions = [
  { code: "NA", name: "North America", flag: "🇺🇸", status: "live", coverage: 98, color: "#00D4FF" },
  { code: "EU", name: "Europe", flag: "🇪🇺", status: "live", coverage: 94, color: "#7B61FF" },
  { code: "APAC", name: "Asia Pacific", flag: "🌏", status: "deploying", coverage: 81, color: "#FF6B6B" },
  { code: "LATAM", name: "Latin America", flag: "🌎", status: "review", coverage: 76, color: "#FFB347" },
  { code: "MEA", name: "Middle East", flag: "🌍", status: "staging", coverage: 58, color: "#2ECC71" },
  { code: "SA", name: "South Asia", flag: "🇮🇳", status: "planned", coverage: 32, color: "#F39C12" },
];

const statusColors = {
  live: { bg: "#0d2e1a", text: "#2ECC71" },
  deploying: { bg: "#0d2a0d", text: "#97E046" },
  review: { bg: "#2a1f0d", text: "#FFB347" },
  staging: { bg: "#0d1a2a", text: "#00D4FF" },
  planned: { bg: "#1a1a2a", text: "#7B61FF" },
};

function App() {
  return (
    <div style={{ backgroundColor: "#0A0E1A", minHeight: "100vh", fontFamily: "Arial, sans-serif" }}>

      <nav style={{ backgroundColor: "#060911", borderBottom: "1px solid #1A2030", padding: "0 32px", height: "60px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <span style={{ fontSize: "24px" }}>🌍</span>
          <span style={{ color: "white", fontWeight: "bold", fontSize: "18px" }}>GLOCALsys</span>
        </div>
        <div style={{ display: "flex", gap: "8px" }}>
          {["Dashboard", "Regions", "Languages", "Pipeline"].map((item) => (
            <button key={item} style={{ backgroundColor: "transparent", border: "none", color: "#6B7280", padding: "6px 16px", borderRadius: "6px", cursor: "pointer", fontSize: "13px" }}>{item}</button>
          ))}
        </div>
        <div style={{ backgroundColor: "#0d2e1a", color: "#2ECC71", padding: "6px 14px", borderRadius: "20px", fontSize: "12px" }}>
          2 Live Deployments
        </div>
      </nav>

      <div style={{ padding: "28px 32px" }}>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: "12px", marginBottom: "28px" }}>
          {stats.map((s, i) => (
            <div key={i} style={{ backgroundColor: "#0D1117", border: "1px solid #1A2030", borderRadius: "10px", padding: "16px 20px" }}>
              <div style={{ fontSize: "11px", color: "#4A5568", textTransform: "uppercase", marginBottom: "6px" }}>{s.label}</div>
              <div style={{ fontSize: "28px", fontWeight: "bold", color: s.color }}>{s.value}</div>
              <div style={{ fontSize: "11px", color: "#4A5568", marginTop: "4px" }}>{s.sub}</div>
            </div>
          ))}
        </div>

        <div style={{ backgroundColor: "#0D1117", border: "1px solid #1A2030", borderRadius: "12px", padding: "20px 24px" }}>
          <div style={{ color: "white", fontWeight: "bold", fontSize: "14px", marginBottom: "16px" }}>Regional Deployment Status</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "12px" }}>
            {regions.map((r, i) => (
              <div key={i} style={{ backgroundColor: "#080B10", border: "1px solid #1A2030", borderRadius: "10px", padding: "14px 16px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "10px" }}>
                  <div>
                    <div style={{ fontSize: "24px" }}>{r.flag}</div>
                    <div style={{ color: "white", fontWeight: "bold", fontSize: "14px" }}>{r.code}</div>
                    <div style={{ color: "#4A5568", fontSize: "11px" }}>{r.name}</div>
                  </div>
                  <div style={{ backgroundColor: statusColors[r.status].bg, color: statusColors[r.status].text, fontSize: "9px", padding: "3px 8px", borderRadius: "20px", textTransform: "uppercase", height: "20px" }}>
                    {r.status}
                  </div>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "10px", color: "#6B7280", marginBottom: "4px" }}>
                  <span>Coverage</span>
                  <span style={{ color: r.color }}>{r.coverage}%</span>
                </div>
                <div style={{ height: "3px", backgroundColor: "#1A2030", borderRadius: "2px", overflow: "hidden" }}>
                  <div style={{ height: "100%", width: r.coverage + "%", backgroundColor: r.color, borderRadius: "2px" }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  )
}

export default App