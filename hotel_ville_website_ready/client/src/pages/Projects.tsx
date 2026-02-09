import { Link } from "wouter";

const projects = [
  {
    id: "hotel-de-ville",
    name: "Hôtel de Ville",
    budget: 1329532.54,
    payments: 969345.053,
    advancement: 0.95,
    description: "Bâtiment civil pour l'administration communale"
  },
  {
    id: "parc-municipal",
    name: "Parc Municipal",
    budget: 609030.594,
    payments: 393.800,
    advancement: 0.64,
    description: "Aménagement d'un parc public pour la commune"
  },
  {
    id: "materiel-proprete",
    name: "Matériel de Propreté",
    budget: 467147.39,
    payments: 467147.39,
    advancement: 1.0,
    description: "Acquisition de matériel de propreté et de collecte des déchets"
  },
  {
    id: "applications",
    name: "Applications Administratives",
    budget: 37337.6,
    payments: 0,
    advancement: 0.0,
    description: "Déploiement de 6 applications informatiques pour la gestion administrative"
  },
  {
    id: "roads",
    name: "Réhabilitation des Voiries",
    budget: 4328747.5,
    payments: 4144413.346,
    advancement: 0.96,
    description: "Réhabilitation et amélioration des pistes rurales (16 pistes - 8,782 ml)"
  }
];

export default function Projects() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Header with Logos and Flag */}
      <header className="bg-blue-600 text-white py-4 border-b-4 border-orange-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center h-16 order-2 md:order-1">
              <img src="/kfw-logo.jpg" alt="KfW" className="h-12 md:h-14 object-contain" />
            </div>
            <div className="flex flex-col items-center order-1 md:order-2">
              <img src="/tunisia-flag.svg" alt="Drapeau Tunisien" className="h-8 mb-2" />
              <h1 className="text-xl md:text-2xl font-bold text-center">
                LA REPUBLIQUE TUNISIENNE<br/>
                <span className="text-xs md:text-sm font-normal uppercase">Ministère de l'Intérieur</span>
              </h1>
            </div>
            <div className="flex items-center h-16 md:h-20 order-3">
              <img src="/commune-logo.jpg" alt="Commune de Ouechtata-Jmila" className="h-14 md:h-20 object-contain" />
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
              <Link href="/" className="text-gray-700 hover:text-blue-600 font-medium">
                Accueil
              </Link>
              <Link href="/projects" className="text-gray-700 hover:text-blue-600 font-medium">
                Projets
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Projects Section */}
      <section className="flex-1 py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-blue-600 mb-4 text-center">
            Projets du Programme FICOL 1
          </h1>
          <p className="text-xl text-gray-600 mb-12 text-center">
            Commune de Ouechtata-Jmila
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project) => {
              let href = `/project/${project.id}`;
              if (project.id === "hotel-de-ville") href = "/about";
              else if (project.id === "roads") href = "/roads-about";
              else if (project.id === "parc-municipal") href = "/parc-about";
              else if (project.id === "materiel-proprete") href = "/materiel-proprete-about";
              else if (project.id === "applications") href = "/applications-about";
              
              return (
              <Link key={project.id} href={href}>
                <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow cursor-pointer h-full">
                  <h2 className="text-2xl font-bold text-blue-600 mb-3">
                    {project.name}
                  </h2>
                  <p className="text-gray-600 mb-4">{project.description}</p>
                  
                  <div className="space-y-3 mb-4">
                    <div>
                      <p className="text-sm text-gray-500">Budget</p>
                      <p className="text-lg font-bold text-gray-800">
                        {(project.budget / 1000).toFixed(2)}  TND
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Avancement</p>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-orange-500 h-2 rounded-full"
                          style={{ width: `${Math.min(project.advancement * 100, 100)}%` }}
                        ></div>
                      </div>
                      <p className="text-sm font-semibold text-gray-700 mt-1">
                        {(project.advancement * 100).toFixed(0)}%
                      </p>
                    </div>
                  </div>

                  <button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 font-medium">
                    Voir les détails
                  </button>
                </div>
              </Link>
            );
            })}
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
