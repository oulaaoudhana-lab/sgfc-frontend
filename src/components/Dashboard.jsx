import { COLORS } from "../utils/constants";

function BarChart({ data, color, maxVal }) {
  const max = maxVal || Math.max(...data.map(d => d.value), 1);
  return (
    <div style={{ display: "flex", alignItems: "flex-end", gap: 8, height: 80 }}>
      {data.map((d, i) => (
        <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
          <div style={{
            width: "100%", background: color, borderRadius: "4px 4px 0 0",
            height: `${(d.value / max) * 60}px`, minHeight: d.value > 0 ? 3 : 0,
            transition: "height 0.3s ease"
          }} />
          <span style={{ fontSize: 10, color: "var(--muted)" }}>{d.label}</span>
        </div>
      ))}
    </div>
  );
}

function Donut({ segments }) {
  const total = segments.reduce((s, x) => s + x.value, 0);
  let offset = 0;
  const R = 35, cx = 50, cy = 50, stroke = 12;
  const circ = 2 * Math.PI * R;
  return (
    <svg viewBox="0 0 100 100" width={100} height={100}>
      {segments.map((seg, i) => {
        const dash = (seg.value / total) * circ;
        const el = (
          <circle key={i} cx={cx} cy={cy} r={R} fill="none"
            stroke={seg.color} strokeWidth={stroke}
            strokeDasharray={`${dash} ${circ - dash}`}
            strokeDashoffset={-offset} strokeLinecap="round"
            transform="rotate(-90 50 50)"
          />
        );
        offset += dash;
        return el;
      })}
      <text x="50" y="53" textAnchor="middle" fontSize="10" fill="var(--text)" fontWeight="600">{total.toLocaleString()} DH</text>
    </svg>
  );
}

function KPICard({ title, value, color, icon }) {
  return (
    <div style={{ background: "var(--surface)", borderRadius: 12, padding: "20px", border: "1px solid var(--border)" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
        <span style={{ fontSize: 28 }}>{icon}</span>
        <div style={{ width: 35, height: 35, background: `${color}15`, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <span style={{ fontSize: 16, color }}>★</span>
        </div>
      </div>
      <div style={{ fontSize: "clamp(22px, 5vw, 28px)", fontWeight: 700, color }}>{value}</div>
      <div style={{ fontSize: "clamp(11px, 3vw, 13px)", color: "var(--muted)", marginTop: 8 }}>{title}</div>
    </div>
  );
}

export default function Dashboard({ factures, alertes, totalMontant, totalConso, byType, byMonth, byQuartier, typeColors }) {
  return (
    <div>
      <div className="kpi-grid" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 24 }}>
        <KPICard icon="💰" title="Total Montants" value={`${totalMontant.toLocaleString()} DH`} color={COLORS.marocRed} />
        <KPICard icon="📈" title="Consommation totale" value={totalConso.toLocaleString()} color={COLORS.marocGreen} />
        <KPICard icon="🧾" title="Factures" value={factures.length} color={COLORS.primary} />
        <KPICard icon="🔔" title="Alertes" value={alertes.length} color={COLORS.warning} />
      </div>

      <div className="charts-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
        <div style={{ background: "var(--surface)", borderRadius: 12, padding: "clamp(12px, 3vw, 16px)", border: "1px solid var(--border)" }}>
          <h3 style={{ fontSize: "clamp(13px, 3.5vw, 14px)", fontWeight: 600, marginBottom: 16 }}>Montants par mois</h3>
          <BarChart data={byMonth} color={COLORS.marocRed} />
        </div>
        <div style={{ background: "var(--surface)", borderRadius: 12, padding: "clamp(12px, 3vw, 16px)", border: "1px solid var(--border)" }}>
          <h3 style={{ fontSize: "clamp(13px, 3.5vw, 14px)", fontWeight: 600, marginBottom: 16 }}>Répartition par type</h3>
          <div style={{ display: "flex", alignItems: "center", gap: "clamp(12px, 4vw, 16px)", flexWrap: "wrap", justifyContent: "center" }}>
            <Donut segments={byType.map(b => ({ value: b.value, color: typeColors[b.type] }))} />
            <div>
              {byType.map(b => (
                <div key={b.type} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                  <div style={{ width: 10, height: 10, borderRadius: 2, background: typeColors[b.type] }} />
                  <span style={{ fontSize: "clamp(11px, 3vw, 12px)", flex: 1, textTransform: "capitalize" }}>{b.type}</span>
                  <span style={{ fontSize: "clamp(11px, 3vw, 12px)", fontWeight: 500 }}>{b.value.toLocaleString()} DH</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div style={{ background: "var(--surface)", borderRadius: 12, padding: "clamp(12px, 3vw, 16px)", border: "1px solid var(--border)" }}>
        <h3 style={{ fontSize: "clamp(13px, 3.5vw, 14px)", fontWeight: 600, marginBottom: 16 }}>Montants par quartier</h3>
        <BarChart data={byQuartier.map(b => ({ label: b.q, value: b.value }))} color={COLORS.marocGreen} />
      </div>
    </div>
  );
}