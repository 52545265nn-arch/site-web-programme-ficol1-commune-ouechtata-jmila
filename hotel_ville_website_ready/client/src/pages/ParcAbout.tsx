import { Link } from "wouter";

export default function ParcAbout() {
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
              <Link href="/" className="text-gray-700 hover:text-blue-600 font-medium">
                Accueil
              </Link>
              <Link href="/projects" className="text-gray-700 hover:text-blue-600 font-medium">
                Projets
              </Link>
              <a href="#" className="text-gray-700 hover:text-blue-600 font-medium">
                Projet
              </a>
              <Link href="/parc-gallery" className="text-gray-700 hover:text-blue-600 font-medium">
                Progression
              </Link>
              <Link href="/parc-financial" className="text-gray-700 hover:text-blue-600 font-medium">
                Finances
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <section className="flex-1 py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-blue-600 mb-4">Parc Municipal</h1>
          <p className="text-xl text-gray-600 mb-8">
            Aménagement d'un parc public pour la commune de Ouechtata-Jmila
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-2xl font-bold text-blue-600 mb-4">Informations Générales</h2>
              <ul className="space-y-3 text-gray-700">
                <li><strong>Budget Total :</strong> 609.031  TND</li>
                <li><strong>Paiements Effectués :</strong> 393.800  TND</li>
                <li><strong>Avancement :</strong> 64.6%</li>
                <li><strong>Financement :</strong> KfW & CPSCL</li>
              </ul>
            </div>

            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-2xl font-bold text-blue-600 mb-4">Description</h2>
              <p className="text-gray-700">
                Le présent projet a pour objet l’aménagement d’un dépôt municipal destiné à assurer la protection, la conservation et le stockage des équipements et matériels de la commune.
              </p>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-2xl font-bold text-blue-600 mb-4">Intervenants</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-lg font-bold text-gray-800 mb-3">Maitrise d'Oeuvre</h3>
                <ul className="space-y-2 text-gray-700">
                  <li><strong>• Architectes :</strong> Bassem Ouechtati, Walid Zouaghi</li>
                  <li><strong>• Ingenieur Conseil :</strong> Zouhir Jabri</li>
                  <li><strong>• Bureaux de Controle :</strong> Assistas</li>
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-800 mb-3">Financement</h3>
                <ul className="space-y-2 text-gray-700">
                  <li><strong>• KfW</strong> - Banque de Developpement Allemande</li>
                  <li><strong>• CPSCL</strong> - Caisse des Prets et Soutien</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="text-xl font-bold mb-4 text-orange-500">Projet</h3>
              <p className="text-gray-300">Parc Municipal - Commune de Ouechtata-Jmila</p>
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
