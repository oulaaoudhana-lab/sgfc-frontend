import { useState, useEffect } from "react";

// ==================== COULEURS ====================
const COLORS = {
  primary: "#0F172A",
  secondary: "#1E293B",
  marocRed: "#C1272D",
  marocGreen: "#006233",
  gold: "#D4AF37",
  bgLight: "#F8FAFC",
  bgDark: "#0F172A",
  surfaceLight: "#FFFFFF",
  surfaceDark: "#1E293B",
  borderLight: "#E2E8F0",
  borderDark: "#334155",
  textLight: "#0F172A",
  textDark: "#F1F5F9",
  mutedLight: "#64748B",
  mutedDark: "#94A3B8",
  success: "#10B981",
  warning: "#F59E0B",
  danger: "#EF4444",
  eau: "#3B82F6",
  electricite: "#F59E0B",
  internet: "#8B5CF6",
};

// ==================== CONTRATS ====================
const CONTRATS = {
  eau: ["1180284", "1180346", "1180568", "1180720", "1180854", "1180856", "1181755", "1181772", "1181775", "1182630", "1182661", "1182756", "1183490", "1199917", "1199924"],
  electricite: ["1253379", "1253487", "1253722", "1253780", "1253845", "1253879", "1255086", "12567065", "1256066", "1868379", "1917661", "1997246", "199724", "2021338", "21370771", "2137072", "2219730", "2425365", "2425366", "2440809", "2440810", "2440811", "2501692", "50735"],
  internet: ["1.68944000", "8.11167564"]
};

// ==================== LIMITES ====================
const LIMITES_MONTANT = {
  eau: 5000,
  electricite: 40000,
  internet: { "1.68944000": 6000, "8.11167564": null }
};

// ==================== DONNÉES ====================
const QUARTIERS = ["Centre", "Ichet", "Imi Ougadir", "Imi Outou"];
const MONTHS = ["Jan", "Fév", "Mar", "Avr", "Mai", "Jun", "Jul", "Aoû", "Sep", "Oct", "Nov", "Déc"];
const YEARS = ["2020", "2021", "2022", "2023", "2024", "2025", "2026"];

const initialFactures = [
  { id: 1, type: "eau", date: "2024-01-15", year: "2024", consommation: 180, montant: 540, quartier: "Centre", user: "Ahmed", contrat: "1180284" },
  { id: 2, type: "electricite", date: "2024-02-10", year: "2024", consommation: 620, montant: 1860, quartier: "Ichet", user: "Fatima", contrat: "1253379" },
  { id: 3, type: "internet", date: "2024-03-05", year: "2024", consommation: 130, montant: 390, quartier: "Imi Ougadir", user: "Ahmed", contrat: "1.68944000" },
  { id: 4, type: "eau", date: "2024-04-20", year: "2024", consommation: 250, montant: 750, quartier: "Imi Outou", user: "Youssef", contrat: "1180346" },
  { id: 5, type: "electricite", date: "2024-05-14", year: "2024", consommation: 410, montant: 1230, quartier: "Centre", user: "Fatima", contrat: "1253487" },
  { id: 6, type: "internet", date: "2024-06-08", year: "2024", consommation: 90, montant: 270, quartier: "Ichet", user: "Youssef", contrat: "8.11167564" },
  { id: 7, type: "eau", date: "2024-07-22", year: "2024", consommation: 310, montant: 930, quartier: "Centre", user: "Ahmed", contrat: "1180568" },
  { id: 8, type: "electricite", date: "2024-08-18", year: "2024", consommation: 580, montant: 1740, quartier: "Imi Ougadir", user: "Fatima", contrat: "1253722" },
];

const initialUsers = [
  { id: 1, name: "employe", email: "employe@sgfc.ma", role: "employe", quartier: "Centre" },
  { id: 3, name: "directeur", email: "@sgfc.ma", role: "directeur", quartier: "Imi Ougadir" },
  { id: 4, name: "Admin System", email: "admin@sgfc.ma", role: "admin", quartier: "Centre" },
];

// ==================== FONCTION ALERTE ====================
function genererAlerte(facture) {
  const { type, montant, contrat } = facture;
  let limite = null;
  
  if (type === "eau") limite = LIMITES_MONTANT.eau;
  else if (type === "electricite") limite = LIMITES_MONTANT.electricite;
  else if (type === "internet" && contrat === "1.68944000") limite = LIMITES_MONTANT.internet["1.68944000"];
  
  if (limite && montant > limite) {
    const niveau = montant > limite * 1.5 ? "critique" : "danger";
    return {
      id: Date.now(),
      factureId: facture.id,
      niveau: niveau,
      message: `⚠️ Dépassement: ${montant.toLocaleString()} DH (limite: ${limite.toLocaleString()} DH)`,
      seuil: limite,
      valeur_actuelle: montant,
      date: new Date().toISOString(),
    };
  }
  return null;
}

// ==================== COMPOSANTS ====================
function BarChart({ data, color }) {
  const max = Math.max(...data.map(d => d.value), 1);
  return (
    <div style={{ display: "flex", alignItems: "flex-end", gap: 8, height: 80 }}>
      {data.map((d, i) => (
        <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
          <div style={{ width: "100%", background: color, borderRadius: "4px 4px 0 0", height: `${(d.value / max) * 60}px`, transition: "height 0.3s" }} />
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
        const el = <circle key={i} cx={cx} cy={cy} r={R} fill="none" stroke={seg.color} strokeWidth={stroke} strokeDasharray={`${dash} ${circ - dash}`} strokeDashoffset={-offset} strokeLinecap="round" transform="rotate(-90 50 50)" />;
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

function FactureForm({ onAdd, onCancel, user }) {
  const [formData, setFormData] = useState({
    type: "eau",
    contrat: CONTRATS.eau[0],
    year: "2026",
    date: new Date().toISOString().split("T")[0],
    consommation: "",
    montant: "",
    quartier: "Centre",
  });

  const getLimiteMessage = () => {
    const { type, montant, contrat } = formData;
    const valeur = parseFloat(montant);
    if (!valeur) return null;
    if (type === "eau" && valeur > LIMITES_MONTANT.eau) return `⚠️ Dépassera la limite Eau (${LIMITES_MONTANT.eau} DH)`;
    if (type === "electricite" && valeur > LIMITES_MONTANT.electricite) return `⚠️ Dépassera la limite Électricité (${LIMITES_MONTANT.electricite} DH)`;
    if (type === "internet" && contrat === "1.68944000" && valeur > LIMITES_MONTANT.internet["1.68944000"]) return `⚠️ Dépassera la limite Internet (${LIMITES_MONTANT.internet["1.68944000"]} DH)`;
    return null;
  };

  const handleSubmit = () => {
    if (!formData.date || !formData.consommation || !formData.montant) {
      alert("Remplissez tous les champs");
      return;
    }
    onAdd({
      ...formData,
      id: Date.now(),
      user: user.name,
      consommation: parseFloat(formData.consommation),
      montant: parseFloat(formData.montant),
    });
  };

  const limiteMessage = getLimiteMessage();

  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ background: "var(--surface)", borderRadius: 16, padding: 28, width: 480, maxWidth: "90%", border: "1px solid var(--border)" }}>
        <h3 style={{ fontSize: 18, marginBottom: 20, color: COLORS.marocRed }}>Nouvelle facture</h3>
        
        <div style={{ marginBottom: 14 }}>
          <label style={{ fontSize: 12, color: "var(--muted)", marginBottom: 6, display: "block" }}>Type</label>
          <select value={formData.type} onChange={e => setFormData({ ...formData, type: e.target.value, contrat: CONTRATS[e.target.value][0] })} style={{ width: "100%" }}>
            <option value="eau">💧 Eau</option>
            <option value="electricite">⚡ Électricité</option>
            <option value="internet">🌐 Internet</option>
          </select>
        </div>

        <div style={{ marginBottom: 14 }}>
          <label style={{ fontSize: 12, color: "var(--muted)", marginBottom: 6, display: "block" }}>Numéro de contrat</label>
          <select value={formData.contrat} onChange={e => setFormData({ ...formData, contrat: e.target.value })} style={{ width: "100%" }}>
            {CONTRATS[formData.type].map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>

        <div style={{ marginBottom: 14 }}>
          <label style={{ fontSize: 12, color: "var(--muted)", marginBottom: 6, display: "block" }}>Quartier</label>
          <select value={formData.quartier} onChange={e => setFormData({ ...formData, quartier: e.target.value })} style={{ width: "100%" }}>
            {QUARTIERS.map(q => <option key={q}>{q}</option>)}
          </select>
        </div>

        <div style={{ marginBottom: 14 }}>
          <label style={{ fontSize: 12, color: "var(--muted)", marginBottom: 6, display: "block" }}>Année</label>
          <select value={formData.year} onChange={e => setFormData({ ...formData, year: e.target.value })} style={{ width: "100%" }}>
            {YEARS.map(y => <option key={y} value={y}>{y}</option>)}
          </select>
        </div>

        <div style={{ marginBottom: 14 }}>
          <label style={{ fontSize: 12, color: "var(--muted)", marginBottom: 6, display: "block" }}>Date</label>
          <input type="date" value={formData.date} onChange={e => setFormData({ ...formData, date: e.target.value })} style={{ width: "100%" }} />
        </div>

        <div style={{ marginBottom: 14 }}>
          <label style={{ fontSize: 12, color: "var(--muted)", marginBottom: 6, display: "block" }}>Consommation</label>
          <input type="number" placeholder="Consommation" value={formData.consommation} onChange={e => setFormData({ ...formData, consommation: e.target.value })} style={{ width: "100%" }} />
        </div>

        <div style={{ marginBottom: 20 }}>
          <label style={{ fontSize: 12, color: "var(--muted)", marginBottom: 6, display: "block" }}>Montant (DH)</label>
          <input type="number" placeholder="Montant" value={formData.montant} onChange={e => setFormData({ ...formData, montant: e.target.value })} style={{ width: "100%", borderColor: limiteMessage ? COLORS.danger : undefined, backgroundColor: limiteMessage ? `${COLORS.danger}10` : undefined }} />
          {limiteMessage && <div style={{ fontSize: 11, color: COLORS.danger, marginTop: 4, padding: "6px 10px", background: `${COLORS.danger}15`, borderRadius: 6 }}>{limiteMessage}</div>}
        </div>

        <div style={{ display: "flex", gap: 12 }}>
          <button onClick={onCancel} style={{ flex: 1, padding: "10px", background: "var(--bg)", borderRadius: 8 }}>Annuler</button>
          <button onClick={handleSubmit} style={{ flex: 1, padding: "10px", background: COLORS.marocRed, color: "#fff", borderRadius: 8 }}>Enregistrer</button>
        </div>
      </div>
    </div>
  );
}

function AlertList({ alertes, onDelete }) {
  if (alertes.length === 0) return <div style={{ background: "var(--surface)", borderRadius: 12, padding: 60, textAlign: "center", color: "var(--muted)" }}>✅ Aucune alerte active</div>;
  
  const getColor = (niveau) => niveau === "critique" ? COLORS.danger : COLORS.warning;
  const getIcon = (niveau) => niveau === "critique" ? "🔴🚨" : "🟠⚠️";
  
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      {alertes.map(a => (
        <div key={a.id} style={{ background: "var(--surface)", borderRadius: 12, padding: "16px 20px", borderLeft: `4px solid ${getColor(a.niveau)}`, display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ fontSize: 28 }}>{getIcon(a.niveau)}</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 600 }}>{a.message}</div>
            <div style={{ fontSize: 11, color: "var(--muted)" }}>📅 {new Date(a.date).toLocaleString()} • Montant: {a.valeur_actuelle?.toLocaleString()} DH</div>
          </div>
          <span className="badge" style={{ background: getColor(a.niveau), color: "#fff", padding: "4px 12px", borderRadius: 12 }}>{a.niveau}</span>
          <button onClick={() => onDelete(a.id)} style={{ background: "transparent", color: COLORS.danger }}>✕</button>
        </div>
      ))}
    </div>
  );
}

function Dashboard({ factures, alertes, totalMontant, totalConso, byType, byMonth, byQuartier, typeColors }) {
  return (
    <div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 24 }}>
        <KPICard icon="💰" title="Total Montants" value={`${totalMontant.toLocaleString()} DH`} color={COLORS.marocRed} />
        <KPICard icon="📈" title="Consommation totale" value={totalConso.toLocaleString()} color={COLORS.marocGreen} />
        <KPICard icon="🧾" title="Factures" value={factures.length} color={COLORS.primary} />
        <KPICard icon="🔔" title="Alertes" value={alertes.length} color={COLORS.warning} />
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
        <div style={{ background: "var(--surface)", borderRadius: 12, padding: 16, border: "1px solid var(--border)" }}>
          <h3 style={{ fontSize: 13, fontWeight: 600, marginBottom: 16 }}>Montants par mois</h3>
          <BarChart data={byMonth} color={COLORS.marocRed} />
        </div>
        <div style={{ background: "var(--surface)", borderRadius: 12, padding: 16, border: "1px solid var(--border)" }}>
          <h3 style={{ fontSize: 13, fontWeight: 600, marginBottom: 16 }}>Répartition par type</h3>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <Donut segments={byType.map(b => ({ value: b.value, color: typeColors[b.type] }))} />
            <div>
              {byType.map(b => <div key={b.type} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}><div style={{ width: 10, height: 10, borderRadius: 2, background: typeColors[b.type] }} /><span style={{ fontSize: 11, flex: 1, textTransform: "capitalize" }}>{b.type}</span><span style={{ fontSize: 11, fontWeight: 500 }}>{b.value.toLocaleString()} DH</span></div>)}
            </div>
          </div>
        </div>
      </div>
      <div style={{ background: "var(--surface)", borderRadius: 12, padding: 16, border: "1px solid var(--border)" }}>
        <h3 style={{ fontSize: 13, fontWeight: 600, marginBottom: 16 }}>Montants par quartier</h3>
        <BarChart data={byQuartier.map(b => ({ label: b.q, value: b.value }))} color={COLORS.marocGreen} />
      </div>
    </div>
  );
}

// ==================== APP PRINCIPALE ====================
export default function App() {
  const [page, setPage] = useState("login");
  const [user, setUser] = useState(null);
  const [factures, setFactures] = useState(initialFactures);
  const [users] = useState(initialUsers);
  const [alertes, setAlertes] = useState(() => {
    const allAlertes = [];
    initialFactures.forEach(f => { const a = genererAlerte(f); if (a) allAlertes.push(a); });
    return allAlertes;
  });
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const [filterQ, setFilterQ] = useState("all");
  const [filterT, setFilterT] = useState("all");
  const [filterY, setFilterY] = useState("all");
  const [filterM, setFilterM] = useState("all");
  const [loginEmail, setLoginEmail] = useState("admin@sgfc.ma");
  const [loginPwd, setLoginPwd] = useState("password");
  const [loginErr, setLoginErr] = useState("");
  const [showAddFacture, setShowAddFacture] = useState(false);
  const [toast, setToast] = useState(null);
  const [theme, setTheme] = useState("light");

  const isDark = theme === "dark";

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
      if (window.innerWidth < 768) setSidebarOpen(false);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const showToastMessage = (msg, type = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleLogin = () => {
    const found = users.find(u => u.email === loginEmail);
    if (found && loginPwd === "password") {
      setUser(found);
      setPage("dashboard");
      setLoginErr("");
    } else {
      setLoginErr("Email ou mot de passe incorrect");
    }
  };

  const handleAddFacture = (nouvelleFacture) => {
    const updatedFactures = [...factures, nouvelleFacture];
    setFactures(updatedFactures);
    const nouvelleAlerte = genererAlerte(nouvelleFacture);
    if (nouvelleAlerte) {
      setAlertes([...alertes, nouvelleAlerte]);
      showToastMessage("⚠️ Alerte générée : dépassement de limite !", "warning");
    } else {
      showToastMessage("Facture ajoutée avec succès");
    }
    setShowAddFacture(false);
  };

  const handleDeleteAlerte = (id) => {
    setAlertes(alertes.filter(a => a.id !== id));
    showToastMessage("Alerte supprimée");
  };

  const handleDeleteFacture = (id) => {
    setFactures(factures.filter(f => f.id !== id));
    setAlertes(alertes.filter(a => a.factureId !== id));
    showToastMessage("Facture supprimée");
  };

  const filtered = factures.filter(f => (filterQ === "all" || f.quartier === filterQ) && (filterT === "all" || f.type === filterT) && (filterY === "all" || f.year === filterY) && (filterM === "all" || new Date(f.date).getMonth() === +filterM));

  const totalMontant = factures.reduce((s, f) => s + f.montant, 0);
  const totalConso = factures.reduce((s, f) => s + f.consommation, 0);
  const byType = ["eau", "electricite", "internet"].map(t => ({ type: t, value: factures.filter(f => f.type === t).reduce((s, f) => s + f.montant, 0) }));
  const byMonth = Array.from({ length: 12 }, (_, i) => ({ label: MONTHS[i], value: factures.filter(f => new Date(f.date).getMonth() === i).reduce((s, f) => s + f.montant, 0) }));
  const byQuartier = QUARTIERS.map(q => ({ q, value: factures.filter(f => f.quartier === q).reduce((s, f) => s + f.montant, 0) }));
  const typeColors = { eau: COLORS.eau, electricite: COLORS.electricite, internet: COLORS.internet };

  const css = `
    * { margin: 0; padding: 0; box-sizing: border-box; }
    :root {
      --bg: ${isDark ? COLORS.bgDark : COLORS.bgLight};
      --surface: ${isDark ? COLORS.surfaceDark : COLORS.surfaceLight};
      --border: ${isDark ? COLORS.borderDark : COLORS.borderLight};
      --text: ${isDark ? COLORS.textDark : COLORS.textLight};
      --muted: ${isDark ? COLORS.mutedDark : COLORS.mutedLight};
    }
    body { font-family: 'Segoe UI', system-ui, sans-serif; background: var(--bg); color: var(--text); }
    input, select { background: var(--bg); border: 1px solid var(--border); color: var(--text); border-radius: 8px; padding: 8px 12px; font-size: 13px; outline: none; width: 100%; }
    button { cursor: pointer; border: none; border-radius: 8px; font-size: 13px; font-weight: 500; transition: all 0.2s; }
    button:hover { opacity: 0.85; transform: translateY(-1px); }
    .badge { display: inline-block; padding: 2px 8px; border-radius: 12px; font-size: 11px; font-weight: 500; }
    @media (max-width: 768px) {
      .kpi-grid { grid-template-columns: repeat(2, 1fr) !important; }
      .charts-grid { grid-template-columns: 1fr !important; }
      .filter-group { flex-direction: column; }
      .filter-group select, .filter-group button { width: 100% !important; }
      .table-container { overflow-x: auto; }
      table { min-width: 800px; }
    }
  `;

  if (page === "login") {
    return (
      <div style={{ minHeight: "100vh", background: `linear-gradient(135deg, ${COLORS.marocRed}10, ${COLORS.marocGreen}10)`, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <style>{css}</style>
        <div style={{ width: 380, maxWidth: "90%", background: "var(--surface)", borderRadius: 20, padding: 32, border: "1px solid var(--border)" }}>
          <div style={{ textAlign: "center", marginBottom: 28 }}>
            <div style={{ width: 60, height: 60, background: `linear-gradient(135deg, ${COLORS.marocRed}, ${COLORS.marocGreen})`, borderRadius: 30, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px" }}><span style={{ fontSize: 28 }}>★</span></div>
            <h1 style={{ fontSize: 24, fontWeight: 700, color: COLORS.marocRed }}>SGFC</h1>
            <p style={{ color: "var(--muted)", fontSize: 13 }}>Système de Gestion des Factures</p>
            <p style={{ color: COLORS.marocGreen, fontSize: 12, marginTop: 6 }}>★ Commune d'Imi Ougadir ★</p>
          </div>
          {loginErr && <div style={{ background: `${COLORS.danger}15`, color: COLORS.danger, padding: 10, borderRadius: 8, marginBottom: 16, fontSize: 12 }}>{loginErr}</div>}
          <input value={loginEmail} onChange={e => setLoginEmail(e.target.value)} placeholder="Email" style={{ marginBottom: 14, width: "100%" }} />
          <input type="password" value={loginPwd} onChange={e => setLoginPwd(e.target.value)} onKeyDown={e => e.key === "Enter" && handleLogin()} placeholder="Mot de passe" style={{ marginBottom: 20, width: "100%" }} />
          <button onClick={handleLogin} style={{ width: "100%", padding: 12, background: COLORS.marocRed, color: "#fff", borderRadius: 10, marginBottom: 12 }}>Se connecter</button>
          <button onClick={() => setTheme(t => t === "dark" ? "light" : "dark")} style={{ width: "100%", padding: 10, background: "var(--bg)", color: "var(--text)", borderRadius: 10 }}>{isDark ? "☀️ Mode clair" : "🌙 Mode sombre"}</button>
        </div>
      </div>
    );
  }

  const navItems = [
    { key: "dashboard", label: "Tableau de bord", icon: "📊", roles: ["admin", "directeur", "employe"] },
    { key: "factures", label: "Factures", icon: "📄", roles: ["admin", "directeur", "employe"] },
    { key: "alertes", label: "Alertes", icon: "⚠️", badge: alertes.length, roles: ["admin", "directeur"] },
    { key: "users", label: "Utilisateurs", icon: "👥", roles: ["admin"] },
  ].filter(i => i.roles.includes(user?.role));

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "var(--bg)" }}>
      <style>{css}</style>

      {toast && <div style={{ position: "fixed", bottom: 20, right: 20, zIndex: 1000, background: toast.type === "error" ? COLORS.danger : COLORS.marocRed, color: "#fff", padding: "10px 16px", borderRadius: 8, fontSize: 13 }}>{toast.msg}</div>}

      {/* Sidebar */}
      <div style={{ width: 240, background: "var(--surface)", borderRight: "1px solid var(--border)", display: "flex", flexDirection: "column", transition: "transform 0.3s", position: isMobile ? "fixed" : "relative", left: 0, top: 0, height: "100vh", zIndex: 1000, transform: sidebarOpen ? "translateX(0)" : "translateX(-100%)" }}>
        <div style={{ padding: "20px 16px", borderBottom: "1px solid var(--border)", display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ width: 36, height: 36, background: `linear-gradient(135deg, ${COLORS.marocRed}, ${COLORS.marocGreen})`, borderRadius: 18, display: "flex", alignItems: "center", justifyContent: "center" }}><span style={{ fontSize: 16 }}>★</span></div>
          <div><div style={{ fontWeight: 700, fontSize: 16, color: COLORS.marocRed }}>SGFC</div><div style={{ fontSize: 9, color: COLORS.marocGreen }}>★ IMI OUGA</div></div>
          {isMobile && <button onClick={() => setSidebarOpen(false)} style={{ marginLeft: "auto", background: "transparent", fontSize: 18 }}>✕</button>}
        </div>
        <nav style={{ padding: "16px 12px", flex: 1 }}>
          {navItems.map(item => (
            <button key={item.key} onClick={() => { setPage(item.key); if (isMobile) setSidebarOpen(false); }} style={{ display: "flex", alignItems: "center", gap: 12, width: "100%", padding: "10px 12px", marginBottom: 4, background: page === item.key ? COLORS.marocRed : "transparent", color: page === item.key ? "#fff" : "var(--text)", borderRadius: 10, textAlign: "left" }}>
              <span style={{ fontSize: 18 }}>{item.icon}</span>
              <span style={{ fontSize: 14, fontWeight: 500 }}>{item.label}</span>
              {item.badge > 0 && <span style={{ background: COLORS.warning, color: "#fff", borderRadius: 10, padding: "0 8px", fontSize: 11, marginLeft: "auto" }}>{item.badge}</span>}
            </button>
          ))}
        </nav>
        <div style={{ padding: "16px", borderTop: "1px solid var(--border)" }}>
          <div style={{ marginBottom: 12, padding: 10, background: "var(--bg)", borderRadius: 10 }}><div style={{ fontSize: 13, fontWeight: 600 }}>{user?.name}</div><div style={{ fontSize: 11, color: COLORS.marocGreen }}>★ {user?.role}</div></div>
          <button onClick={() => setTheme(t => t === "dark" ? "light" : "dark")} style={{ width: "100%", padding: 8, background: "var(--bg)", color: "var(--text)", borderRadius: 8, marginBottom: 8 }}>{isDark ? "☀️ Mode clair" : "🌙 Mode sombre"}</button>
          <button onClick={() => { setUser(null); setPage("login"); }} style={{ width: "100%", padding: 8, background: `${COLORS.danger}15`, color: COLORS.danger, borderRadius: 8 }}>🚪 Déconnexion</button>
        </div>
      </div>

      {isMobile && sidebarOpen && <div onClick={() => setSidebarOpen(false)} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", zIndex: 999 }} />}

      {/* Main content */}
      <div style={{ flex: 1, overflow: "auto", width: isMobile ? "100%" : "auto" }}>
        <div style={{ background: "var(--surface)", borderBottom: "1px solid var(--border)", padding: "12px 20px", display: "flex", alignItems: "center", gap: 16, position: "sticky", top: 0, zIndex: 100 }}>
          <button onClick={() => setSidebarOpen(true)} style={{ background: "transparent", fontSize: 20, display: isMobile ? "block" : "none" }}>☰</button>
          <h2 style={{ fontSize: 16, fontWeight: 600 }}>{navItems.find(n => n.key === page)?.label || ""}</h2>
          <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 8 }}><span>🇲🇦</span><span style={{ fontSize: 11, color: "var(--muted)" }}>{new Date().toLocaleDateString("fr-FR")}</span></div>
        </div>

        <div style={{ padding: 24 }}>
          {page === "dashboard" && <Dashboard factures={factures} alertes={alertes} totalMontant={totalMontant} totalConso={totalConso} byType={byType} byMonth={byMonth} byQuartier={byQuartier} typeColors={typeColors} />}

          {page === "factures" && (
            <div>
              <div className="filter-group" style={{ display: "flex", gap: 10, marginBottom: 20, flexWrap: "wrap" }}>
                <select value={filterQ} onChange={e => setFilterQ(e.target.value)} style={{ width: 140 }}><option value="all">Tous quartiers</option>{QUARTIERS.map(q => <option key={q}>{q}</option>)}</select>
                <select value={filterT} onChange={e => setFilterT(e.target.value)} style={{ width: 130 }}><option value="all">Tous types</option><option value="eau">💧 Eau</option><option value="electricite">⚡ Électricité</option><option value="internet">🌐 Internet</option></select>
                <select value={filterY} onChange={e => setFilterY(e.target.value)} style={{ width: 110 }}><option value="all">Toutes années</option>{YEARS.map(y => <option key={y} value={y}>{y}</option>)}</select>
                <select value={filterM} onChange={e => setFilterM(e.target.value)} style={{ width: 120 }}><option value="all">Tous mois</option>{MONTHS.map((m, i) => <option key={i} value={i}>{m}</option>)}</select>
                {(user?.role === "employe" || user?.role === "admin") && <button onClick={() => setShowAddFacture(true)} style={{ background: COLORS.marocRed, color: "#fff", padding: "8px 20px", borderRadius: 8 }}>+ Ajouter</button>}
              </div>

              {showAddFacture && <FactureForm onAdd={handleAddFacture} onCancel={() => setShowAddFacture(false)} user={user} />}

              <div className="table-container" style={{ background: "var(--surface)", borderRadius: 12, border: "1px solid var(--border)", overflow: "auto" }}>
                <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13, minWidth: 800 }}>
                  <thead><tr style={{ background: "var(--bg)" }}>{["#", "Type", "Contrat", "Année", "Date", "Consommation", "Montant", "Quartier", "Agent", "Alertes", ""].map(h => <th key={h} style={{ padding: "12px 12px", textAlign: "left", fontWeight: 600, color: COLORS.marocRed, fontSize: 12 }}>{h}</th>)}</tr></thead>
                  <tbody>
                    {filtered.map(f => {
                      const hasAlerte = alertes.some(a => a.factureId === f.id);
                      return (
                        <tr key={f.id} style={{ borderTop: "1px solid var(--border)", background: hasAlerte ? `${COLORS.warning}10` : "transparent" }}>
                          <td style={{ padding: "10px 12px" }}>{f.id}</td>
                          <td style={{ padding: "10px 12px" }}><span className="badge" style={{ background: `${typeColors[f.type]}20`, color: typeColors[f.type] }}>{f.type === "eau" ? "💧" : f.type === "electricite" ? "⚡" : "🌐"} {f.type}</span></td>
                          <td style={{ padding: "10px 12px", fontFamily: "monospace" }}>{f.contrat}</td>
                          <td style={{ padding: "10px 12px" }}>{f.year}</td>
                          <td style={{ padding: "10px 12px" }}>{f.date}</td>
                          <td style={{ padding: "10px 12px" }}>{f.consommation}</td>
                          <td style={{ padding: "10px 12px", fontWeight: 600, color: hasAlerte ? COLORS.danger : "inherit" }}>{f.montant.toLocaleString()} DH</td>
                          <td style={{ padding: "10px 12px" }}>{f.quartier}</td>
                          <td style={{ padding: "10px 12px", color: "var(--muted)" }}>{f.user}</td>
                          <td style={{ padding: "10px 12px" }}>{hasAlerte && <span className="badge" style={{ background: COLORS.warning, color: "#fff" }}>⚠️</span>}</td>
                          <td style={{ padding: "10px 12px" }}>{(user?.role === "admin" || user?.role === "employe") && <button onClick={() => handleDeleteFacture(f.id)} style={{ background: "transparent", color: COLORS.danger }}>✕</button>}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
                {filtered.length === 0 && <div style={{ padding: 40, textAlign: "center", color: "var(--muted)" }}>Aucune facture trouvée</div>}
              </div>
            </div>
          )}

          {page === "alertes" && <AlertList alertes={alertes} onDelete={handleDeleteAlerte} />}

          {page === "users" && (
            <div className="table-container" style={{ background: "var(--surface)", borderRadius: 12, border: "1px solid var(--border)", overflow: "auto" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13, minWidth: 500 }}>
                <thead><tr style={{ background: "var(--bg)" }}>{["#", "Nom", "Email", "Rôle", "Quartier"].map(h => <th key={h} style={{ padding: "12px 16px", textAlign: "left", fontWeight: 600, color: COLORS.marocRed }}>{h}</th>)}</tr></thead>
                <tbody>
                  {users.map(u => (
                    <tr key={u.id} style={{ borderTop: "1px solid var(--border)" }}>
                      <td style={{ padding: "10px 16px" }}>{u.id}</td>
                      <td style={{ padding: "10px 16px", fontWeight: 500 }}>{u.name}</td>
                      <td style={{ padding: "10px 16px", color: "var(--muted)" }}>{u.email}</td>
                      <td style={{ padding: "10px 16px" }}><span className="badge" style={{ background: u.role === "admin" ? `${COLORS.marocRed}20` : `${COLORS.marocGreen}20`, color: u.role === "admin" ? COLORS.marocRed : COLORS.marocGreen }}>{u.role}</span></td>
                      <td style={{ padding: "10px 16px" }}>{u.quartier}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}