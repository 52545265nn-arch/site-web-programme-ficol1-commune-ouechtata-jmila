import { useRoute } from "wouter";

const projectsData: Record<string, any> = {
  "hotel-de-ville": {
    name: "Hôtel de Ville",
    description: "Bâtiment civil pour l'administration communale",
    budget: 1329532.54,
    payments: 969345.053,
    advancement: 0.95,
    details: [
      { item: "Acquisitions Biens", cost: 227.5, paid: 227.5, progress: 1.0 },
      { item: "Campagne Géotechnique", cost: 7.021, paid: 7.021, progress: 1.0 },
      { item: "Étude Conception", cost: 58.036, paid: 37.479, progress: 0.8 },
      { item: "Suivi et Contrôle", cost: 5.712, paid: 2.285, progress: 0.8 },
      { item: "Exécution Travaux", cost: 1031.264, paid: 969.345, progress: 0.95 }
    ]
  },
  "parc-municipal": {
    name: "Parc Municipal",
    description: "Aménagement d'un parc public pour la commune",
    budget: 609030.594,
    payments: 263581.544,
    advancement: 0.3,
    details: [
      { item: "Acquisitions Biens", cost: 191.844, paid: 191.844, progress: 1.0 },
      { item: "Campagne Géotechnique", cost: 7.021, paid: 7.021, progress: 1.0 },
      { item: "Étude Conception", cost: 31.718, paid: 0, progress: 1.0 },
      { item: "Suivi et Contrôle", cost: 5.712, paid: 2.285, progress: 0.6 },
      { item: "Exécution Travaux", cost: 372.736, paid: 69.453, progress: 0.3 }
    ]
  },
  "infrastructure": {
    name: "Infrastructure",
    description: "Travaux d'infrastructure routière et d'assainissement",
    budget: 4349210.77,
    payments: 3726642.709,
    advancement: 1.0,
    details: [
      { item: "Étude Suivi et Contrôle", cost: 20.34, paid: 14.126, progress: 0.8 },
      { item: "Exécution Lot 2", cost: 1353.03, paid: 1352.047, progress: 1.0 },
      { item: "Exécution Lot 3", cost: 1317.04, paid: 1289.022, progress: 1.03 },
      { item: "Exécution Lot 1", cost: 1658.801, paid: 1475.449, progress: 0.92 }
    ]
  },
  "materiel-proprete": {
    name: "Matériel de Propreté",
    description: "Acquisition de matériel de propreté et de collecte des déchets",
    budget: 467147.39,
    payments: 467147.39,
    advancement: 1.0,
    details: [
      { item: "Camion Nacelle Tractopelle JCB", cost: 275.0, paid: 275.0, progress: 1.0 },
      { item: "Camion à Benne Basculante", cost: 130.54, paid: 130.54, progress: 1.0 },
      { item: "Tracteur", cost: 61.607, paid: 61.607, progress: 1.0 }
    ]
  },
  "applications": {
    name: "Applications Administratives",
    description: "Déploiement de 6 applications informatiques pour la gestion administrative",
    budget: 37337.6,
    payments: 0,
    advancement: 0.0,
    details: [
      { item: "GRB (Gestion Ressources Budgétaires)", cost: 10500.0, paid: 0, progress: 0.0 },
      { item: "Makatib (Gestion Courrier)", cost: 5600.0, paid: 0, progress: 0.0 },
      { item: "Makhzoun (Gestion Stocks)", cost: 8700.0, paid: 0, progress: 0.0 },
      { item: "Mankoulet (Gestion Biens Mobiliers)", cost: 7300.0, paid: 0, progress: 0.0 },
      { item: "Centre de Service", cost: 3500.0, paid: 0, progress: 0.0 },
      { item: "GesPare (Gestion Parc Roulant)", cost: 1737.6, paid: 0, progress: 0.0 }
    ]
  }
};

export default function ProjectDetail() {
  const [match, params] = useRoute("/project/:id");
  const projectId = params?.id as string;
  const project = projectsData[projectId];

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Projet non trouvé</h1>
          <a href="/projects" className="text-blue-600 hover:underline">
            Retour aux projets
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Header */}
      <header className="bg-blue-600 text-white py-4 border-b-4 border-orange-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <div className="flex items-center h-16">
              <img src="/kfw-logo.jpg" alt="KfW" className="h-14 object-contain" />
            </div>
            <div className="flex flex-col items-center">
              <img src="/tunisia-flag.svg" alt="Drapeau Tunisien" className="h-8 mb-2" />
              <h1 className="text-2xl font-bold text-center">
                LA REPUBLIQUE TUNISIENNE<br/>
                <span className="text-sm font-normal">MINISTÈRE DE L'INTÉRIEUR</span>
              </h1>
            </div>
            <div className="flex items-center h-20">
              <img src="/commune-logo.jpg" alt="Commune de Ouechtata-Jmila" className="h-20 object-contain" />
            </div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div className="text-2xl font-bold text-blue-600">Projets FICOL 1</div>
            <div className="flex gap-6">
              <a href="/" className="text-gray-700 hover:text-blue-600 font-medium">
                Accueil
              </a>
              <a href="/projects" className="text-gray-700 hover:text-blue-600 font-medium">
                Projets
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <section className="flex-1 py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-blue-600 mb-4">{project.name}</h1>
          <p className="text-xl text-gray-600 mb-8">{project.description}</p>

          {/* Budget Overview */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-sm text-gray-500 mb-2">Budget Total</h3>
              <p className="text-3xl font-bold text-blue-600">
                {(project.budget / 1000).toFixed(2)} M TND
              </p>
            </div>
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-sm text-gray-500 mb-2">Paiements Effectués</h3>
              <p className="text-3xl font-bold text-green-600">
                {(project.payments / 1000).toFixed(2)} M TND
              </p>
            </div>
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-sm text-gray-500 mb-2">Avancement</h3>
              <p className="text-3xl font-bold text-orange-600">
                {(project.advancement * 100).toFixed(0)}%
              </p>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="bg-white rounded-lg shadow p-6 mb-12">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Avancement Financier</h2>
            <div className="w-full bg-gray-200 rounded-full h-4">
              <div
                className="bg-gradient-to-r from-blue-600 to-orange-500 h-4 rounded-full"
                style={{ width: `${Math.min(project.advancement * 100, 100)}%` }}
              ></div>
            </div>
            <p className="text-sm text-gray-600 mt-2">
              {(project.payments / 1000).toFixed(2)} M TND sur {(project.budget / 1000).toFixed(2)} M TND
            </p>
          </div>

          {/* Details Table */}
          <div className="bg-white rounded-lg shadow overflow-hidden">
            <div className="px-6 py-4 bg-blue-600 text-white">
              <h2 className="text-2xl font-bold">Détails des Dépenses</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-100 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Poste</th>
                    <th className="px-6 py-3 text-right text-sm font-semibold text-gray-700">Coût (K TND)</th>
                    <th className="px-6 py-3 text-right text-sm font-semibold text-gray-700">Payé (K TND)</th>
                    <th className="px-6 py-3 text-right text-sm font-semibold text-gray-700">Avancement</th>
                  </tr>
                </thead>
                <tbody>
                  {project.details.map((detail: any, idx: number) => (
                    <tr key={idx} className="border-b border-gray-200 hover:bg-gray-50">
                      <td className="px-6 py-4 text-gray-800">{detail.item}</td>
                      <td className="px-6 py-4 text-right text-gray-800 font-semibold">
                        {detail.cost.toFixed(3)}
                      </td>
                      <td className="px-6 py-4 text-right text-gray-800 font-semibold">
                        {detail.paid.toFixed(3)}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <div className="w-24 bg-gray-200 rounded-full h-2">
                            <div
                              className="bg-orange-500 h-2 rounded-full"
                              style={{ width: `${Math.min(detail.progress * 100, 100)}%` }}
                            ></div>
                          </div>
                          <span className="text-sm font-semibold text-gray-700 w-12">
                            {(detail.progress * 100).toFixed(0)}%
                          </span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="text-xl font-bold mb-4 text-orange-500">Projets</h3>
              <p className="text-gray-300">Programme FICOL 1 - Commune de Ouechtata-Jmila</p>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-4 text-orange-500">Financement</h3>
              <p className="text-gray-300">KfW & CPSCL</p>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-4 text-orange-500">Contact</h3>
              <p className="text-gray-300">
                Commune d'Ouechtata-Jmila<br/>
                Route nationale N°7 9012
              </p>
            </div>
          </div>
          <div className="border-t border-gray-700 pt-8 text-center text-gray-400">
            <p>&copy; 2025 Projets FICOL 1 - Commune Ouechtata-Jmila. Tous droits réservés.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
