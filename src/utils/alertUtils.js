import { LIMITES_MONTANT } from "./constants";

/**
 * Vérifie si le montant dépasse la limite et génère une alerte
 */
export function genererAlerte(facture) {
  const { type, montant, contrat } = facture;
  
  let limite = null;
  
  if (type === "eau") {
    limite = LIMITES_MONTANT.eau;
  } else if (type === "electricite") {
    limite = LIMITES_MONTANT.electricite;
  } else if (type === "internet") {
    if (contrat === "1.68944000") {
      limite = LIMITES_MONTANT.internet["1.68944000"];
    } else {
      return null;
    }
  }
  
  if (limite && montant > limite) {
    const depassement = ((montant - limite) / limite) * 100;
    const niveau = montant > limite * 1.5 ? "critique" : "danger";
    
    return {
      id: Date.now(),
      factureId: facture.id,
      type: "montant",
      niveau: niveau,
      message: `⚠️ Dépassement de la limite: ${montant.toLocaleString()} DH (limite: ${limite.toLocaleString()} DH) - Dépassement de ${depassement.toFixed(0)}%`,
      seuil: limite,
      valeur_actuelle: montant,
      date: new Date().toISOString(),
    };
  }
  
  return null;
}