import { COLORS } from "../utils/constants";

export default function AlertList({ alertes, onDelete }) {
  if (alertes.length === 0) {
    return (
      <div style={{ background: "var(--surface)", borderRadius: 12, padding: 60, textAlign: "center", color: "var(--muted)" }}>
        ✅ Aucune alerte active
      </div>
    );
  }

  const getIcon = (niveau) => {
    if (niveau === "critique") return "🔴🚨";
    if (niveau === "danger") return "🟠⚠️";
    return "🔔⚠️";
  };

  const getColor = (niveau) => {
    if (niveau === "critique") return COLORS.danger;
    if (niveau === "danger") return COLORS.warning;
    return COLORS.eau;
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      {alertes.map(alerte => (
        <div key={alerte.id} style={{
          background: "var(--surface)", borderRadius: 12, padding: "16px 20px",
          border: `1px solid ${getColor(alerte.niveau)}40`,
          borderLeft: `4px solid ${getColor(alerte.niveau)}`,
          display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap"
        }}>
          <div style={{ fontSize: 28 }}>{getIcon(alerte.niveau)}</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 600, marginBottom: 4 }}>{alerte.message}</div>
            <div style={{ fontSize: 11, color: "var(--muted)" }}>
              📅 {new Date(alerte.date).toLocaleString()} • Montant: {alerte.valeur_actuelle?.toLocaleString()} DH • Limite: {alerte.seuil?.toLocaleString()} DH
            </div>
          </div>
          <span className="badge" style={{
            background: getColor(alerte.niveau),
            color: "#fff", textTransform: "uppercase", fontSize: 11, padding: "4px 12px"
          }}>
            {alerte.niveau}
          </span>
          <button onClick={() => onDelete(alerte.id)} style={{ background: "transparent", color: COLORS.danger, fontSize: 16, padding: "4px 8px" }}>✕</button>
        </div>
      ))}
    </div>
  );
}