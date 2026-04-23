// Couleurs professionnelles
export const COLORS = {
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

// Contrats par type
export const CONTRATS = {
  eau: [
    "1180284", "1180346", "1180568", "1180720", "1180854",
    "1180856", "1181755", "1181772", "1181775", "1182630",
    "1182661", "1182756", "1183490", "1199917", "1199924"
  ],
  electricite: [
    "1253379", "1253487", "1253722", "1253780", "1253845",
    "1253879", "1255086", "12567065", "1256066", "1868379",
    "1917661", "1997246", "199724", "2021338", "21370771",
    "2137072", "2219730", "2425365", "2425366", "2440809",
    "2440810", "2440811", "2501692", "50735"
  ],
  internet: [
    "1.68944000", "8.11167564"
  ]
};

// LIMITES DE MONTANT POUR ALERTES
export const LIMITES_MONTANT = {
  eau: 5000,
  electricite: 40000,
  internet: {
    "1.68944000": 6000,
    "8.11167564": null
  }
};

// Quartiers
export const QUARTIERS = ["Centre", "Ichet", "Imi Ougadir", "Imi Outou"];

// Mois
export const MONTHS = ["Jan", "Fév", "Mar", "Avr", "Mai", "Jun", "Jul", "Aoû", "Sep", "Oct", "Nov", "Déc"];

// Années disponibles
export const YEARS = Array.from({ length: 11 }, (_, i) => (2020 + i).toString());

// Données initiales
export const initialFactures = [
  { id: 1, type: "eau", date: "2024-01-15", year: "2024", consommation: 180, montant: 540, quartier: "Centre", user: "Ahmed", contrat: "1180284" },
  { id: 2, type: "electricite", date: "2024-02-10", year: "2024", consommation: 620, montant: 1860, quartier: "Ichet", user: "Fatima", contrat: "1253379" },
  { id: 3, type: "internet", date: "2024-03-05", year: "2024", consommation: 130, montant: 390, quartier: "Imi Ougadir", user: "Ahmed", contrat: "1.68944000" },
  { id: 4, type: "eau", date: "2024-04-20", year: "2024", consommation: 250, montant: 750, quartier: "Imi Outou", user: "Youssef", contrat: "1180346" },
  { id: 5, type: "electricite", date: "2024-05-14", year: "2024", consommation: 410, montant: 1230, quartier: "Centre", user: "Fatima", contrat: "1253487" },
  { id: 6, type: "internet", date: "2024-06-08", year: "2024", consommation: 90, montant: 270, quartier: "Ichet", user: "Youssef", contrat: "8.11167564" },
  { id: 7, type: "eau", date: "2024-07-22", year: "2024", consommation: 310, montant: 930, quartier: "Centre", user: "Ahmed", contrat: "1180568" },
  { id: 8, type: "electricite", date: "2024-08-18", year: "2024", consommation: 580, montant: 1740, quartier: "Imi Ougadir", user: "Fatima", contrat: "1253722" },
];

export const initialUsers = [
  { id: 1, name: "Ahmed Benali", email: "ahmed@sgfc.ma", role: "employe", quartier: "Centre" },
  { id: 2, name: "Fatima Zahra", email: "fatima@sgfc.ma", role: "employe", quartier: "Ichet" },
  { id: 3, name: "Youssef Idrissi", email: "youssef@sgfc.ma", role: "directeur", quartier: "Imi Ougadir" },
  { id: 4, name: "Admin System", email: "admin@sgfc.ma", role: "admin", quartier: "Centre" },
];