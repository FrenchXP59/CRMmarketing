export interface StrategieMarketing {
  id: string;
  nom: string;
  description: string;
  cout: number;
  gainEstime: number;
  delai: number; // en semaines
  type: 'Emailing' | 'Réseaux sociaux' | 'Webinaires' | 'Contenu premium';
}

export const strategiesMarketing: StrategieMarketing[] = [
  // Emailing
  {
    id: 'email-1',
    nom: 'Campagne Email Nurturing',
    description: 'Séquence de 5 emails personnalisés sur 3 semaines',
    cout: 1500,
    gainEstime: 15,
    delai: 3,
    type: 'Emailing'
  },
  {
    id: 'email-2',
    nom: 'Newsletter Hebdomadaire',
    description: 'Newsletter avec contenu de valeur pendant 2 mois',
    cout: 2000,
    gainEstime: 20,
    delai: 8,
    type: 'Emailing'
  },
  {
    id: 'email-3',
    nom: 'Email de Réactivation',
    description: 'Campagne ciblée pour contacts inactifs',
    cout: 800,
    gainEstime: 8,
    delai: 2,
    type: 'Emailing'
  },

  // Réseaux sociaux
  {
    id: 'social-1',
    nom: 'Campagne LinkedIn Ads',
    description: 'Publicités ciblées sur LinkedIn pendant 1 mois',
    cout: 3000,
    gainEstime: 25,
    delai: 4,
    type: 'Réseaux sociaux'
  },
  {
    id: 'social-2',
    nom: 'Content Marketing Social',
    description: 'Création et diffusion de contenu sur 3 plateformes',
    cout: 2500,
    gainEstime: 18,
    delai: 6,
    type: 'Réseaux sociaux'
  },
  {
    id: 'social-3',
    nom: 'Influencer Partnership',
    description: 'Collaboration avec 3 micro-influenceurs sectoriels',
    cout: 4000,
    gainEstime: 30,
    delai: 5,
    type: 'Réseaux sociaux'
  },

  // Webinaires
  {
    id: 'webinar-1',
    nom: 'Webinaire Expert',
    description: 'Webinaire de 1h avec expert reconnu du secteur',
    cout: 3500,
    gainEstime: 35,
    delai: 6,
    type: 'Webinaires'
  },
  {
    id: 'webinar-2',
    nom: 'Série de Mini-Webinaires',
    description: '4 webinaires de 30min sur des sujets spécialisés',
    cout: 2800,
    gainEstime: 28,
    delai: 8,
    type: 'Webinaires'
  },
  {
    id: 'webinar-3',
    nom: 'Webinaire Interactif',
    description: 'Session Q&A avec démonstration produit',
    cout: 2200,
    gainEstime: 22,
    delai: 4,
    type: 'Webinaires'
  },

  // Contenu premium
  {
    id: 'content-1',
    nom: 'Livre Blanc Sectoriel',
    description: 'Guide complet de 30 pages sur les tendances du secteur',
    cout: 4500,
    gainEstime: 40,
    delai: 10,
    type: 'Contenu premium'
  },
  {
    id: 'content-2',
    nom: 'Étude de Cas Détaillée',
    description: 'Analyse approfondie de 3 success stories clients',
    cout: 2000,
    gainEstime: 15,
    delai: 5,
    type: 'Contenu premium'
  },
  {
    id: 'content-3',
    nom: 'Template Pack Premium',
    description: 'Kit de 10 templates personnalisables pour les prospects',
    cout: 1200,
    gainEstime: 12,
    delai: 3,
    type: 'Contenu premium'
  },
  {
    id: 'content-4',
    nom: 'Calculateur ROI',
    description: 'Outil interactif de calcul de retour sur investissement',
    cout: 3000,
    gainEstime: 25,
    delai: 7,
    type: 'Contenu premium'
  }
];