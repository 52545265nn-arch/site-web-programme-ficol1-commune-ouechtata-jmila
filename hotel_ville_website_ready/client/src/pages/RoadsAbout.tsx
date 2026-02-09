import { Link } from "wouter";

export default function RoadsAbout() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <header className="bg-blue-600 text-white py-4 border-b-4 border-orange-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <div className="flex items-center h-16">
              <img src="/kfw-logo.jpg" alt="KfW" className="h-14 object-contain" />
            </div>
            <div className="flex flex-col items-center">
              <img src="/tunisia-flag.svg" alt="Drapeau Tunisien" className="h-8 mb-2" />
              <h1 className="text-2xl font-bold text-center">LA REPUBLIQUE TUNISIENNE</h1>
            </div>
            <div className="flex items-center h-20">
              <img src="/commune-logo.jpg" alt="Commune" className="h-20 object-contain" />
            </div>
          </div>
        </div>
      </header>

      <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div className="text-2xl font-bold text-blue-600">Projets FICOL 1</div>
            <div className="flex gap-6">
              <Link href="/" className="text-gray-700 hover:text-blue-600 font-medium">Accueil</Link>
              <Link href="/projects" className="text-gray-700 hover:text-blue-600 font-medium">Projets</Link>
              <a href="#" className="text-gray-700 hover:text-blue-600 font-medium">Projet</a>
              <Link href="/roads-pistes" className="text-gray-700 hover:text-blue-600 font-medium">Pistes</Link>
              <Link href="/roads-financial" className="text-gray-700 hover:text-blue-600 font-medium">Finances</Link>
            </div>
          </div>
        </div>
      </nav>

      <section className="flex-1 py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-blue-600 mb-4">Réhabilitation des Voiries</h1>
          <p className="text-xl text-gray-600 mb-8">
            Projet de réhabilitation et d'amélioration des routes et pistes dans la Commune de Ouechtata-Jmila
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-2xl font-bold text-blue-600 mb-4">Objectifs du Projet</h2>
              <ul className="space-y-3 text-gray-700">
                <li>✓ Amélioration de l'accessibilité routière</li>
                <li>✓ Réhabilitation des pistes rurales</li>
                <li>✓ Renforcement de l'infrastructure locale</li>
                <li>✓ Amélioration de la qualité de vie des habitants</li>
              </ul>
            </div>

            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-2xl font-bold text-blue-600 mb-4">Structure du Projet</h2>
              <ul className="space-y-3 text-gray-700">
                <li><strong>Lot 1 :</strong> 10 pistes - 3,242 ml</li>
                <li><strong>Lot 2 :</strong> 3 pistes - 2,989 ml</li>
                <li><strong>Lot 3 :</strong> 3 pistes - 2,704 ml</li>
                <li><strong>Total :</strong> 16 pistes - 8,782 ml</li>
              </ul>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6 mb-8">
            <h2 className="text-2xl font-bold text-blue-600 mb-4">Intervenants</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-lg font-bold text-gray-800 mb-3">Entreprises de Realisation</h3>
                <ul className="space-y-2 text-gray-700">
                  <li><strong>Lot 1 & 3 :</strong> ISB</li>
                  <li><strong>Lot 2 :</strong> SOGETRA</li>
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-800 mb-3">Etude et Controle</h3>
                <ul className="space-y-2 text-gray-700">
                  <li><strong>• BEces</strong> - Bureau d'Etudes et de Controle</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-2xl font-bold text-blue-600 mb-4">Financement</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <p className="text-gray-600 mb-2">KfW</p>
                <p className="text-2xl font-bold text-blue-600">Financement Principal</p>
              </div>
              <div className="text-center">
                <p className="text-gray-600 mb-2">CPSCL</p>
                <p className="text-2xl font-bold text-blue-600">Soutien</p>
              </div>
              <div className="text-center">
                <p className="text-gray-600 mb-2">Commune</p>
                <p className="text-2xl font-bold text-blue-600">Bénéficiaire</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-gray-400">
            <p>&copy; 2025 Projets FICOL 1 - Commune Ouechtata-Jmila. Tous droits réservés.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
