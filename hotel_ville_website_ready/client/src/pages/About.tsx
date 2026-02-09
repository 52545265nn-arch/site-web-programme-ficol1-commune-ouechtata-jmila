import { Link } from "wouter";

export default function About() {
  const facades = [
    { src: "/facade_1.jpg", title: "Vue générale de la façade" },
    { src: "/facade_2.jpg", title: "Détail de la façade latérale" },
    { src: "/facade_3.jpg", title: "Vue de l'entrée principale" },
    { src: "/facade_4.jpg", title: "Vue d'ensemble du projet" },
    { src: "/facade_5.jpg", title: "Intérieur en cours de finition" },
  ];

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
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-2xl font-bold text-blue-600">
              Hôtel de Ville
            </div>
            <div className="flex flex-wrap justify-center gap-4 md:gap-6">
              <Link href="/" className="text-gray-700 hover:text-blue-600 font-medium">
                Accueil
              </Link>
              <Link href="/about" className="text-gray-700 hover:text-blue-600 font-medium">
                Projet
              </Link>
              <Link href="/gallery" className="text-gray-700 hover:text-blue-600 font-medium">
                Progression
              </Link>
              <Link href="/financial" className="text-gray-700 hover:text-blue-600 font-medium">
                Finances
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1">
        {/* Hero */}
        <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl font-bold mb-4">À Propos du Projet</h1>
            <p className="text-xl text-blue-100">Hôtel de Ville de la Commune de Ouechtata-Jmila</p>
          </div>
        </section>

        {/* Project Overview */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-blue-600 mb-8 text-center">
              Présentation du Projet
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div>
                <p className="text-gray-700 text-lg mb-6 leading-relaxed">
                  Le projet de construction de l'Hôtel de Ville de la Commune de Ouechtata-Jmila représente un engagement majeur vers le développement infrastructurel et administratif de la commune.
                </p>
                <p className="text-gray-700 text-lg mb-6 leading-relaxed">
                  Financé par la KfW à travers la Caisse des Prêts et de Soutien des Collectivités Locales (CPSCL), ce projet vise à doter la commune d'un bâtiment moderne et fonctionnel pour les services administratifs.
                </p>
                <p className="text-gray-700 text-lg leading-relaxed">
                  Les travaux ont été réalisés par la société SOGETRA, sous la supervision d'une équipe d'architectes et de coordinateurs techniques qualifiés.
                </p>
              </div>
              <div className="bg-blue-50 p-8 rounded-lg">
                <h3 className="text-2xl font-bold text-blue-600 mb-6">Informations Clés</h3>
                <div className="space-y-4">
                  <div>
                    <p className="font-bold text-gray-800">Localisation</p>
                    <p className="text-gray-600">Commune de Ouechtata-Jmila</p>
                  </div>
                  <div>
                    <p className="font-bold text-gray-800">Maître d'Ouvrage</p>
                    <p className="text-gray-600">Commune d'Ouechtata-Jmila</p>
                  </div>
                  <div>
                    <p className="font-bold text-gray-800">Entreprise Réalisatrice</p>
                    <p className="text-gray-600">SOGETRA</p>
                  </div>
                  <div>
                    <p className="font-bold text-gray-800">Financement</p>
                    <p className="text-gray-600">KfW & CPSCL</p>
                  </div>
                  <div>
                    <p className="font-bold text-gray-800">Durée Estimée</p>
                    <p className="text-gray-600">Février 2025 - Octobre 2025</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Facade Gallery */}
        <section className="bg-gray-50 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-blue-600 mb-12 text-center">
              Vues de la Façade
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {facades.map((facade, index) => (
                <div key={index} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition">
                  <img 
                    src={facade.src} 
                    alt={facade.title}
                    className="w-full h-64 object-cover"
                  />
                  <div className="p-4">
                    <p className="text-gray-800 font-medium text-center">{facade.title}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Supervisors and Architects */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-blue-600 mb-12 text-center">
              Architectes - Conception et Suivi
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-white rounded-lg shadow-lg p-8 border-t-4 border-blue-600">
                <h3 className="text-2xl font-bold text-gray-800 mb-2">
                  Bassem Ouechtati
                </h3>
                <p className="text-orange-500 font-bold mb-4">
                  Architecte - Conception et Suivi
                </p>
                <p className="text-gray-600">
                  Conception architecturale et suivi des travaux de construction.
                </p>
              </div>

              <div className="bg-white rounded-lg shadow-lg p-8 border-t-4 border-orange-500">
                <h3 className="text-2xl font-bold text-gray-800 mb-2">
                  Walid Zouaghi
                </h3>
                <p className="text-orange-500 font-bold mb-4">
                  Architecte - Conception et Suivi
                </p>
                <p className="text-gray-600">
                  Conception architecturale et suivi des travaux de construction.
                </p>
              </div>

              <div className="bg-white rounded-lg shadow-lg p-8 border-t-4 border-green-600">
                <h3 className="text-2xl font-bold text-gray-800 mb-2">
                  Zouhir Jabri
                </h3>
                <p className="text-orange-500 font-bold mb-4">
                  Ingénieur Conseil - Conception et Suivi de Travaux
                </p>
                <p className="text-gray-600">
                  Ingénierie de conception et suivi technique des travaux de construction.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Technical and Administrative Coordinators */}
        <section className="bg-gray-50 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-blue-600 mb-12 text-center">
              Coordinateurs Technique et Administratif
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-white rounded-lg shadow-lg p-8 border-t-4 border-blue-600">
                <div className="flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mx-auto mb-6">
                  <span className="text-2xl font-bold text-blue-600">1</span>
                </div>
                <h3 className="text-2xl font-bold text-center text-gray-800 mb-2">
                  Slim Haddad
                </h3>
                <p className="text-center text-orange-500 font-bold mb-4">
                  Coordinateur Technique et Administratif
                </p>
                <p className="text-center text-gray-600">
                  Coordination technique et soutien administratif du projet
                </p>
              </div>

              <div className="bg-white rounded-lg shadow-lg p-8 border-t-4 border-orange-500">
                <div className="flex items-center justify-center w-16 h-16 bg-orange-100 rounded-full mx-auto mb-6">
                  <span className="text-2xl font-bold text-orange-500">2</span>
                </div>
                <h3 className="text-2xl font-bold text-center text-gray-800 mb-2">
                  Mohamed Kachroudi
                </h3>
                <p className="text-center text-orange-500 font-bold mb-4">
                  Coordinateur Technique et Administratif
                </p>
                <p className="text-center text-gray-600">
                  Coordination technique et gestion administrative du projet
                </p>
              </div>

              <div className="bg-white rounded-lg shadow-lg p-8 border-t-4 border-green-600">
                <div className="flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mx-auto mb-6">
                  <span className="text-2xl font-bold text-green-600">3</span>
                </div>
                <h3 className="text-2xl font-bold text-center text-gray-800 mb-2">
                  Makrem Belgeid
                </h3>
                <p className="text-center text-orange-500 font-bold mb-4">
                  point focal assistance technique et administrative
                </p>
                <p className="text-center text-gray-600">
                  architecte-expert national GOPA tech TUNISIA BRANCH
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Municipal Direction */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-blue-600 mb-12 text-center">
              Direction Municipale
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-2xl mx-auto">
              <div className="bg-white rounded-lg shadow-lg p-8 border-l-4 border-blue-600">
                <h3 className="text-2xl font-bold text-gray-800 mb-2">
                  Madame Hasnaoui Hayet
                </h3>
                <p className="text-orange-500 font-bold">
                  Direction Municipale
                </p>
              </div>

              <div className="bg-white rounded-lg shadow-lg p-8 border-l-4 border-orange-500">
                <h3 className="text-2xl font-bold text-gray-800 mb-2">
                  Monsieur Mohamed Nsibi
                </h3>
                <p className="text-orange-500 font-bold">
                  Direction Municipale
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="text-xl font-bold mb-4 text-orange-500">Projet</h3>
              <p className="text-gray-300">
                Hôtel de Ville de la Commune de Ouechtata-Jmila
              </p>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-4 text-orange-500">Financement</h3>
              <p className="text-gray-300">
                KfW & CPSCL
              </p>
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
            <p>&copy; 2025 Projet de Construction - Hôtel de Ville Ouechtata-Jmila. Tous droits réservés.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

