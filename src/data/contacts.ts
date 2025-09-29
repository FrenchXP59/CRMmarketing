export interface Contact {
  id: number;
  prenom: string;
  nom: string;
  entreprise: string;
  secteur: string;
  ville: string;
  score: number;
  visiteTarifs: boolean;
  contenuTelecharge: boolean;
}

export const contacts: Contact[] = [
  {
    id: 1,
    prenom: "Marie",
    nom: "Dubois",
    entreprise: "TechStart SAS",
    secteur: "Technologie",
    ville: "Paris",
    score: 85,
    visiteTarifs: true,
    contenuTelecharge: true
  },
  {
    id: 2,
    prenom: "Pierre",
    nom: "Martin",
    entreprise: "Conseil & Co",
    secteur: "Conseil",
    ville: "Lyon",
    score: 72,
    visiteTarifs: true,
    contenuTelecharge: false
  },
  {
    id: 3,
    prenom: "Sophie",
    nom: "Bernard",
    entreprise: "HealthCare Plus",
    secteur: "Santé",
    ville: "Marseille",
    score: 90,
    visiteTarifs: true,
    contenuTelecharge: true
  },
  {
    id: 4,
    prenom: "Lucas",
    nom: "Petit",
    entreprise: "EduTech Solutions",
    secteur: "Éducation",
    ville: "Toulouse",
    score: 68,
    visiteTarifs: false,
    contenuTelecharge: true
  },
  {
    id: 5,
    prenom: "Emma",
    nom: "Robert",
    entreprise: "Green Energy Corp",
    secteur: "Énergie",
    ville: "Nantes",
    score: 78,
    visiteTarifs: true,
    contenuTelecharge: false
  },
  {
    id: 6,
    prenom: "Thomas",
    nom: "Richard",
    entreprise: "Finance Pro",
    secteur: "Finance",
    ville: "Paris",
    score: 82,
    visiteTarifs: true,
    contenuTelecharge: true
  },
  {
    id: 7,
    prenom: "Camille",
    nom: "Durand",
    entreprise: "Retail Innovation",
    secteur: "Commerce",
    ville: "Lille",
    score: 65,
    visiteTarifs: false,
    contenuTelecharge: false
  },
  {
    id: 8,
    prenom: "Antoine",
    nom: "Moreau",
    entreprise: "Auto Solutions",
    secteur: "Automobile",
    ville: "Strasbourg",
    score: 75,
    visiteTarifs: true,
    contenuTelecharge: true
  },
  {
    id: 9,
    prenom: "Julie",
    nom: "Simon",
    entreprise: "Media Digital",
    secteur: "Médias",
    ville: "Bordeaux",
    score: 88,
    visiteTarifs: true,
    contenuTelecharge: true
  },
  {
    id: 10,
    prenom: "Maxime",
    nom: "Laurent",
    entreprise: "Construction Plus",
    secteur: "BTP",
    ville: "Nice",
    score: 70,
    visiteTarifs: false,
    contenuTelecharge: true
  },
  {
    id: 11,
    prenom: "Léa",
    nom: "Lefebvre",
    entreprise: "Fashion Forward",
    secteur: "Mode",
    ville: "Paris",
    score: 77,
    visiteTarifs: true,
    contenuTelecharge: false
  },
  {
    id: 12,
    prenom: "Nicolas",
    nom: "Roux",
    entreprise: "Agri Tech",
    secteur: "Agriculture",
    ville: "Rennes",
    score: 73,
    visiteTarifs: false,
    contenuTelecharge: true
  },
  {
    id: 13,
    prenom: "Clara",
    nom: "Vincent",
    entreprise: "Travel Expert",
    secteur: "Tourisme",
    ville: "Montpellier",
    score: 81,
    visiteTarifs: true,
    contenuTelecharge: true
  },
  {
    id: 14,
    prenom: "Hugo",
    nom: "Fournier",
    entreprise: "Sport & Wellness",
    secteur: "Sport",
    ville: "Lyon",
    score: 69,
    visiteTarifs: false,
    contenuTelecharge: false
  },
  {
    id: 15,
    prenom: "Manon",
    nom: "Michel",
    entreprise: "Legal Advisors",
    secteur: "Juridique",
    ville: "Paris",
    score: 84,
    visiteTarifs: true,
    contenuTelecharge: true
  },
  {
    id: 16,
    prenom: "Julien",
    nom: "Garcia",
    entreprise: "Food Innovation",
    secteur: "Agroalimentaire",
    ville: "Toulouse",
    score: 76,
    visiteTarifs: true,
    contenuTelecharge: false
  },
  {
    id: 17,
    prenom: "Chloé",
    nom: "David",
    entreprise: "Beauty Care",
    secteur: "Cosmétique",
    ville: "Cannes",
    score: 79,
    visiteTarifs: true,
    contenuTelecharge: true
  },
  {
    id: 18,
    prenom: "Romain",
    nom: "Bertrand",
    entreprise: "Logistics Pro",
    secteur: "Logistique",
    ville: "Le Havre",
    score: 71,
    visiteTarifs: false,
    contenuTelecharge: true
  },
  {
    id: 19,
    prenom: "Amélie",
    nom: "Girard",
    entreprise: "Insurance Plus",
    secteur: "Assurance",
    ville: "Marseille",
    score: 86,
    visiteTarifs: true,
    contenuTelecharge: true
  },
  {
    id: 20,
    prenom: "Valentin",
    nom: "Bonnet",
    entreprise: "Real Estate Pro",
    secteur: "Immobilier",
    ville: "Lyon",
    score: 74,
    visiteTarifs: true,
    contenuTelecharge: false
  }
];

export const secteurs = [...new Set(contacts.map(c => c.secteur))].sort();
export const villes = [...new Set(contacts.map(c => c.ville))].sort();