import { useState } from "react";
import { CONTRATS, QUARTIERS, YEARS, LIMITES_MONTANT, COLORS } from "../utils/constants";

export default function FactureForm({ onAdd, onCancel, user }) {
  const [formData, setFormData] = useState({
    type: "eau",
    contrat: CONTRATS.eau[0],
    year: new Date().getFullYear().toString(),
    date: new Date().toISOString().split("T")[0],
    consommation: "",
    montant: "",
    quartier: "Centre",
  });

  const getLimiteMessage = () => {
    const { type, montant, contrat } = formData;
    const valeur = parseFloat(montant);
    
    if (!valeur) return null;
    
    if (type === "eau" && valeur > LIMITES_MONTANT.eau) {
      return `⚠️ Dépassera la limite Eau (${LIMITES_MONTANT.eau} DH)`;
    }
    if (type === "electricite" && valeur > LIMITES_MONTANT.electricite) {
      return `⚠️ Dépassera la limite Électricité (${LIMITES_MONTANT.electricite} DH)`;
    }
    if (type === "internet" && contrat === "1.68944000" && valeur > LIMITES_MONTANT.internet["1.68944000"]) {
      return `⚠️ Dépassera la limite Internet (${LIMITES_MONTANT.internet["1.68944000"]} DH)`;
    }
    return null;
  };

  const handleSubmit = () => {
    if (!formData.date || !formData.consommation || !formData.montant) {
      alert("Remplissez tous les champs");
      return;
    }
    
    const nouvelleFacture = {
      ...formData,
      id: Date.now(),
      user: user.name,
      consommation: parseFloat(formData.consommation),
      montant: parseFloat(formData.montant),
    };
    
    onAdd(nouvelleFacture);
  };

  const limiteMessage = getLimiteMessage();

  return (
    <div style={{
      position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", zIndex: 1000,
      display: "flex", alignItems: "center", justifyContent: "center"
    }}>
      <div style={{
        background: "var(--surface)", borderRadius: 16, padding: 28,
        width: 480, maxWidth: "90%", border: "1px solid var(--border)"
      }}>
        <h3 style={{ fontSize: 18, marginBottom: 20, color: COLORS.marocRed }}>Nouvelle facture</h3>
        
        <div style={{ marginBottom: 14 }}>
          <label style={{ fontSize: 12, color: "var(--muted)", marginBottom: 6, display: "block" }}>Type</label>
          <select 
            value={formData.type} 
            onChange={e => setFormData({ ...formData, type: e.target.value, contrat: CONTRATS[e.target.value][0] })} 
            style={{ width: "100%" }}
          >
            <option value="eau">💧 Eau</option>
            <option value="electricite">⚡ Électricité</option>
            <option value="internet">🌐 Internet</option>
          </select>
        </div>

        <div style={{ marginBottom: 14 }}>
          <label style={{ fontSize: 12, color: "var(--muted)", marginBottom: 6, display: "block" }}>Numéro de contrat</label>
          <select 
            value={formData.contrat} 
            onChange={e => setFormData({ ...formData, contrat: e.target.value })} 
            style={{ width: "100%" }}
          >
            {CONTRATS[formData.type].map(contrat => (
              <option key={contrat} value={contrat}>{contrat}</option>
            ))}
          </select>
        </div>

        <div style={{ marginBottom: 14 }}>
          <label style={{ fontSize: 12, color: "var(--muted)", marginBottom: 6, display: "block" }}>Quartier</label>
          <select 
            value={formData.quartier} 
            onChange={e => setFormData({ ...formData, quartier: e.target.value })} 
            style={{ width: "100%" }}
          >
            {QUARTIERS.map(q => <option key={q}>{q}</option>)}
          </select>
        </div>

        <div style={{ marginBottom: 14 }}>
          <label style={{ fontSize: 12, color: "var(--muted)", marginBottom: 6, display: "block" }}>Année</label>
          <select 
            value={formData.year} 
            onChange={e => setFormData({ ...formData, year: e.target.value })} 
            style={{ width: "100%" }}
          >
            {YEARS.map(y => <option key={y} value={y}>{y}</option>)}
          </select>
        </div>

        <div style={{ marginBottom: 14 }}>
          <label style={{ fontSize: 12, color: "var(--muted)", marginBottom: 6, display: "block" }}>Date</label>
          <input 
            type="date" 
            value={formData.date} 
            onChange={e => setFormData({ ...formData, date: e.target.value })} 
            style={{ width: "100%" }} 
          />
        </div>

        <div style={{ marginBottom: 14 }}>
          <label style={{ fontSize: 12, color: "var(--muted)", marginBottom: 6, display: "block" }}>Consommation</label>
          <input 
            type="number" 
            placeholder="Consommation" 
            value={formData.consommation} 
            onChange={e => setFormData({ ...formData, consommation: e.target.value })} 
            style={{ width: "100%" }} 
          />
        </div>

        <div style={{ marginBottom: 20 }}>
          <label style={{ fontSize: 12, color: "var(--muted)", marginBottom: 6, display: "block" }}>Montant (DH)</label>
          <input 
            type="number" 
            placeholder="Montant" 
            value={formData.montant} 
            onChange={e => setFormData({ ...formData, montant: e.target.value })} 
            style={{ 
              width: "100%",
              borderColor: limiteMessage ? COLORS.danger : undefined,
              backgroundColor: limiteMessage ? `${COLORS.danger}10` : undefined
            }} 
          />
          {limiteMessage && (
            <div style={{ fontSize: 11, color: COLORS.danger, marginTop: 4, padding: "6px 10px", background: `${COLORS.danger}15`, borderRadius: 6 }}>
              {limiteMessage}
            </div>
          )}
        </div>

        <div style={{ display: "flex", gap: 12 }}>
          <button onClick={onCancel} style={{ flex: 1, padding: "10px", background: "var(--bg)", borderRadius: 8 }}>Annuler</button>
          <button onClick={handleSubmit} style={{ flex: 1, padding: "10px", background: COLORS.marocRed, color: "#fff", borderRadius: 8 }}>Enregistrer</button>
        </div>
      </div>
    </div>
  );
}