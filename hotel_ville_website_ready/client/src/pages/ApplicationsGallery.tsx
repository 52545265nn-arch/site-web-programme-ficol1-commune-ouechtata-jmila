import { Link } from "wouter";

export default function ApplicationsAdministrativesGallery() {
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
              <Link href="/applications-about" className="text-gray-700 hover:text-blue-600 font-medium">Projet</Link>
              <a href="#" className="text-gray-700 hover:text-blue-600 font-medium">Progression</a>
              <Link href="/applications-financial" className="text-gray-700 hover:text-blue-600 font-medium">Finances</Link>
            </div>
          </div>
        </div>
      </nav>

      <section className="flex-1 py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-blue-600 mb-4">Progression des Travaux</h1>
          <p className="text-gray-600 mb-8">Applications Administratives - Commune de Ouechtata-Jmila</p>
          <div className="bg-white rounded-lg shadow p-8 text-center">
            <p className="text-gray-600 text-lg">Photos de progression à venir</p>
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
