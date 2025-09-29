import React, { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Slider } from '@/components/ui/slider';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Progress } from '@/components/ui/progress';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { contacts, secteurs, villes, Contact } from '@/data/contacts';
import { strategiesMarketing, StrategieMarketing } from '@/data/strategies';
import { 
  Users, 
  Building2, 
  MapPin, 
  TrendingUp, 
  Target, 
  Euro,
  Clock,
  Calculator
} from 'lucide-react';

interface Filters {
  secteurs: string[];
  villes: string[];
  scoreRange: [number, number];
  visiteTarifs: boolean | null;
  contenuTelecharge: boolean | null;
}

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8', '#82CA9D'];

export default function Index() {
  const [filters, setFilters] = useState<Filters>({
    secteurs: [],
    villes: [],
    scoreRange: [0, 100],
    visiteTarifs: null,
    contenuTelecharge: null
  });

  const [selectedStrategies, setSelectedStrategies] = useState<string[]>([]);

  // Filtrage des contacts
  const filteredContacts = useMemo(() => {
    return contacts.filter(contact => {
      if (filters.secteurs.length > 0 && !filters.secteurs.includes(contact.secteur)) return false;
      if (filters.villes.length > 0 && !filters.villes.includes(contact.ville)) return false;
      if (contact.score < filters.scoreRange[0] || contact.score > filters.scoreRange[1]) return false;
      if (filters.visiteTarifs !== null && contact.visiteTarifs !== filters.visiteTarifs) return false;
      if (filters.contenuTelecharge !== null && contact.contenuTelecharge !== filters.contenuTelecharge) return false;
      return true;
    });
  }, [filters]);

  // Données pour les graphiques
  const secteurData = useMemo(() => {
    const secteurCount = filteredContacts.reduce((acc, contact) => {
      acc[contact.secteur] = (acc[contact.secteur] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    return Object.entries(secteurCount).map(([secteur, count]) => ({
      secteur: secteur.length > 10 ? secteur.substring(0, 10) + '...' : secteur,
      count
    }));
  }, [filteredContacts]);

  const scoreData = useMemo(() => {
    const ranges = [
      { range: '0-20', min: 0, max: 20 },
      { range: '21-40', min: 21, max: 40 },
      { range: '41-60', min: 41, max: 60 },
      { range: '61-80', min: 61, max: 80 },
      { range: '81-100', min: 81, max: 100 }
    ];

    return ranges.map(({ range, min, max }) => ({
      range,
      count: filteredContacts.filter(c => c.score >= min && c.score <= max).length
    }));
  }, [filteredContacts]);

  // Calculs des stratégies sélectionnées
  const selectedStrategiesData = useMemo(() => {
    return strategiesMarketing.filter(s => selectedStrategies.includes(s.id));
  }, [selectedStrategies]);

  const totalBudget = selectedStrategiesData.reduce((sum, s) => sum + s.cout, 0);
  const totalGain = selectedStrategiesData.reduce((sum, s) => sum + s.gainEstime, 0);
  const maxDelai = selectedStrategiesData.length > 0 ? Math.max(...selectedStrategiesData.map(s => s.delai)) : 0;
  const coutParLead = totalGain > 0 ? totalBudget / totalGain : 0;
  const contactsActuels = filteredContacts.length;
  const totalProspects = contactsActuels + totalGain;
  const progressionObjectif = Math.min((totalProspects / 100) * 100, 100);

  const handleSecteurChange = (secteur: string, checked: boolean) => {
    setFilters(prev => ({
      ...prev,
      secteurs: checked 
        ? [...prev.secteurs, secteur]
        : prev.secteurs.filter(s => s !== secteur)
    }));
  };

  const handleVilleChange = (ville: string, checked: boolean) => {
    setFilters(prev => ({
      ...prev,
      villes: checked 
        ? [...prev.villes, ville]
        : prev.villes.filter(v => v !== ville)
    }));
  };

  const handleStrategyChange = (strategyId: string, checked: boolean) => {
    setSelectedStrategies(prev => 
      checked 
        ? [...prev, strategyId]
        : prev.filter(id => id !== strategyId)
    );
  };

  const resetFilters = () => {
    setFilters({
      secteurs: [],
      villes: [],
      scoreRange: [0, 100],
      visiteTarifs: null,
      contenuTelecharge: null
    });
  };

  const strategiesByType = useMemo(() => {
    const types = ['Emailing', 'Réseaux sociaux', 'Webinaires', 'Contenu premium'] as const;
    return types.reduce((acc, type) => {
      acc[type] = strategiesMarketing.filter(s => s.type === type);
      return acc;
    }, {} as Record<string, StrategieMarketing[]>);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center py-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Zenith Marketing Analyzer
          </h1>
          <p className="text-lg text-gray-600">
            Analysez votre base de contacts et optimisez vos stratégies marketing
          </p>
        </div>

        {/* Tableau de bord principal */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Contacts Filtrés</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{filteredContacts.length}</div>
              <p className="text-xs text-muted-foreground">
                sur {contacts.length} contacts totaux
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Score Moyen</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {filteredContacts.length > 0 
                  ? Math.round(filteredContacts.reduce((sum, c) => sum + c.score, 0) / filteredContacts.length)
                  : 0
                }
              </div>
              <p className="text-xs text-muted-foreground">
                /100 points
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Prospects Totaux</CardTitle>
              <Target className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalProspects}</div>
              <p className="text-xs text-muted-foreground">
                Objectif: 100 prospects
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Budget Total</CardTitle>
              <Euro className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalBudget.toLocaleString()}€</div>
              <p className="text-xs text-muted-foreground">
                {selectedStrategiesData.length} stratégies
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Jauge d'objectif */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="h-5 w-5" />
              Progression vers l'objectif (100 prospects)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Progression actuelle</span>
                <span>{totalProspects}/100 prospects</span>
              </div>
              <Progress value={progressionObjectif} className="h-3" />
              <div className="text-xs text-muted-foreground">
                {progressionObjectif >= 100 
                  ? "🎉 Objectif atteint !" 
                  : `Il vous reste ${100 - totalProspects} prospects à atteindre`
                }
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Filtres */}
          <Card className="lg:col-span-1">
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle>Filtres</CardTitle>
                <Button variant="outline" size="sm" onClick={resetFilters}>
                  Réinitialiser
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Secteurs */}
              <div>
                <h4 className="font-medium mb-3 flex items-center gap-2">
                  <Building2 className="h-4 w-4" />
                  Secteurs
                </h4>
                <div className="space-y-2 max-h-40 overflow-y-auto">
                  {secteurs.map(secteur => (
                    <div key={secteur} className="flex items-center space-x-2">
                      <Checkbox
                        id={`secteur-${secteur}`}
                        checked={filters.secteurs.includes(secteur)}
                        onCheckedChange={(checked) => 
                          handleSecteurChange(secteur, checked as boolean)
                        }
                      />
                      <label 
                        htmlFor={`secteur-${secteur}`}
                        className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                      >
                        {secteur}
                      </label>
                    </div>
                  ))}
                </div>
              </div>

              <Separator />

              {/* Villes */}
              <div>
                <h4 className="font-medium mb-3 flex items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  Villes
                </h4>
                <div className="space-y-2 max-h-40 overflow-y-auto">
                  {villes.map(ville => (
                    <div key={ville} className="flex items-center space-x-2">
                      <Checkbox
                        id={`ville-${ville}`}
                        checked={filters.villes.includes(ville)}
                        onCheckedChange={(checked) => 
                          handleVilleChange(ville, checked as boolean)
                        }
                      />
                      <label 
                        htmlFor={`ville-${ville}`}
                        className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                      >
                        {ville}
                      </label>
                    </div>
                  ))}
                </div>
              </div>

              <Separator />

              {/* Score */}
              <div>
                <h4 className="font-medium mb-3">Score ({filters.scoreRange[0]} - {filters.scoreRange[1]})</h4>
                <Slider
                  value={filters.scoreRange}
                  onValueChange={(value) => setFilters(prev => ({ ...prev, scoreRange: value as [number, number] }))}
                  max={100}
                  min={0}
                  step={10}
                  className="w-full"
                />
              </div>

              <Separator />

              {/* Visite tarifs */}
              <div>
                <h4 className="font-medium mb-3">Visite page tarifs</h4>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="visite-tous"
                      checked={filters.visiteTarifs === null}
                      onCheckedChange={() => setFilters(prev => ({ ...prev, visiteTarifs: null }))}
                    />
                    <label htmlFor="visite-tous" className="text-sm">Tous</label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="visite-oui"
                      checked={filters.visiteTarifs === true}
                      onCheckedChange={() => setFilters(prev => ({ ...prev, visiteTarifs: true }))}
                    />
                    <label htmlFor="visite-oui" className="text-sm">Oui</label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="visite-non"
                      checked={filters.visiteTarifs === false}
                      onCheckedChange={() => setFilters(prev => ({ ...prev, visiteTarifs: false }))}
                    />
                    <label htmlFor="visite-non" className="text-sm">Non</label>
                  </div>
                </div>
              </div>

              <Separator />

              {/* Contenu téléchargé */}
              <div>
                <h4 className="font-medium mb-3">Contenu téléchargé</h4>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="contenu-tous"
                      checked={filters.contenuTelecharge === null}
                      onCheckedChange={() => setFilters(prev => ({ ...prev, contenuTelecharge: null }))}
                    />
                    <label htmlFor="contenu-tous" className="text-sm">Tous</label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="contenu-oui"
                      checked={filters.contenuTelecharge === true}
                      onCheckedChange={() => setFilters(prev => ({ ...prev, contenuTelecharge: true }))}
                    />
                    <label htmlFor="contenu-oui" className="text-sm">Oui</label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="contenu-non"
                      checked={filters.contenuTelecharge === false}
                      onCheckedChange={() => setFilters(prev => ({ ...prev, contenuTelecharge: false }))}
                    />
                    <label htmlFor="contenu-non" className="text-sm">Non</label>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Visualisations et contacts */}
          <div className="lg:col-span-2 space-y-6">
            {/* Graphiques */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Distribution par secteur</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={200}>
                    <BarChart data={secteurData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis 
                        dataKey="secteur" 
                        fontSize={12}
                        angle={-45}
                        textAnchor="end"
                        height={60}
                      />
                      <YAxis fontSize={12} />
                      <Tooltip />
                      <Bar dataKey="count" fill="#3b82f6" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Répartition des scores</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={200}>
                    <PieChart>
                      <Pie
                        data={scoreData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ range, count }) => count > 0 ? `${range}: ${count}` : ''}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="count"
                      >
                        {scoreData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>

            {/* Liste des contacts */}
            <Card>
              <CardHeader>
                <CardTitle>Contacts filtrés ({filteredContacts.length})</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 max-h-96 overflow-y-auto">
                  {filteredContacts.map(contact => (
                    <div key={contact.id} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex-1">
                        <div className="font-medium">
                          {contact.prenom} {contact.nom}
                        </div>
                        <div className="text-sm text-gray-600">
                          {contact.entreprise} • {contact.secteur}
                        </div>
                        <div className="text-sm text-gray-500">
                          {contact.ville}
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant="secondary">
                          Score: {contact.score}
                        </Badge>
                        {contact.visiteTarifs && (
                          <Badge variant="outline" className="text-green-600">
                            Tarifs ✓
                          </Badge>
                        )}
                        {contact.contenuTelecharge && (
                          <Badge variant="outline" className="text-blue-600">
                            Contenu ✓
                          </Badge>
                        )}
                      </div>
                    </div>
                  ))}
                  {filteredContacts.length === 0 && (
                    <div className="text-center py-8 text-gray-500">
                      Aucun contact ne correspond aux filtres sélectionnés
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Stratégies Marketing */}
        <Card>
          <CardHeader>
            <CardTitle className="text-xl">Stratégies Marketing</CardTitle>
            <p className="text-sm text-gray-600">
              Sélectionnez les stratégies pour atteindre votre objectif de 100 prospects
            </p>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {Object.entries(strategiesByType).map(([type, strategies]) => (
                <div key={type}>
                  <h3 className="font-semibold mb-3 text-lg">{type}</h3>
                  <div className="space-y-3">
                    {strategies.map(strategy => (
                      <div key={strategy.id} className="border rounded-lg p-4">
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex items-center space-x-2">
                            <Checkbox
                              id={strategy.id}
                              checked={selectedStrategies.includes(strategy.id)}
                              onCheckedChange={(checked) => 
                                handleStrategyChange(strategy.id, checked as boolean)
                              }
                            />
                            <label htmlFor={strategy.id} className="font-medium">
                              {strategy.nom}
                            </label>
                          </div>
                        </div>
                        <p className="text-sm text-gray-600 mb-3">{strategy.description}</p>
                        <div className="flex justify-between text-sm">
                          <span className="flex items-center gap-1">
                            <Euro className="h-3 w-3" />
                            {strategy.cout.toLocaleString()}€
                          </span>
                          <span className="flex items-center gap-1">
                            <Users className="h-3 w-3" />
                            +{strategy.gainEstime} contacts
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {strategy.delai} sem.
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Résumé des calculs */}
        {selectedStrategiesData.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calculator className="h-5 w-5" />
                Résumé de votre stratégie
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="text-center p-4 bg-blue-50 rounded-lg">
                  <div className="text-2xl font-bold text-blue-600">
                    {totalBudget.toLocaleString()}€
                  </div>
                  <div className="text-sm text-gray-600">Budget total</div>
                </div>
                <div className="text-center p-4 bg-green-50 rounded-lg">
                  <div className="text-2xl font-bold text-green-600">
                    +{totalGain}
                  </div>
                  <div className="text-sm text-gray-600">Nouveaux contacts</div>
                </div>
                <div className="text-center p-4 bg-purple-50 rounded-lg">
                  <div className="text-2xl font-bold text-purple-600">
                    {coutParLead > 0 ? Math.round(coutParLead) : 0}€
                  </div>
                  <div className="text-sm text-gray-600">Coût par lead</div>
                </div>
                <div className="text-center p-4 bg-orange-50 rounded-lg">
                  <div className="text-2xl font-bold text-orange-600">
                    {maxDelai} sem.
                  </div>
                  <div className="text-sm text-gray-600">Délai maximum</div>
                </div>
              </div>
              
              <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                <h4 className="font-medium mb-2">Stratégies sélectionnées :</h4>
                <div className="space-y-1">
                  {selectedStrategiesData.map(strategy => (
                    <div key={strategy.id} className="text-sm">
                      • {strategy.nom} - {strategy.cout.toLocaleString()}€ - +{strategy.gainEstime} contacts
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}