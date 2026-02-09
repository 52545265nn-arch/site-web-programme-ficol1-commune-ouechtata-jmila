import { Link } from "wouter";

export default function ParcFinancial() {
  const details = [
    { item: "Acquisitions Biens", cost: 191.844, paid: 191.844, progress: 1.0 },
    { item: "Campagne Géotechnique", cost: 7.021, paid: 7.021, progress: 1.0 },
    { item: "Étude Conception", cost: 31.718, paid: 0, progress: 1.0 },
    { item: "Suivi et Contrôle", cost: 5.712, paid: 2.285, progress: 0.6 },
    { item: "Exécution Travaux", cost: 372.736, paid: 191544.881, progress: 0.51 }
  ];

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
              <Link href="/parc-about" className="text-gray-700 hover:text-blue-600 font-medium">Projet</Link>
              <Link href="/parc-gallery" className="text-gray-700 hover:text-blue-600 font-medium">Progression</Link>
              <a href="#" className="text-gray-700 hover:text-blue-600 font-medium">Finances</a>
            </div>
          </div>
        </div>
      </nav>

      <section className="flex-1 py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-blue-600 mb-8">Finances</h1>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-sm text-gray-500 mb-2">Budget Total</h3>
              <p className="text-3xl font-bold text-blue-600">609.03 M TND</p>
            </div>
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-sm text-gray-500 mb-2">Paiements</h3>
              <p className="text-3xl font-bold text-green-600">393.800 M TND</p>
            </div>
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-sm text-gray-500 mb-2">Avancement</h3>
              <p className="text-3xl font-bold text-orange-600">64.60%</p>
            </div>
          </div>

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
                  {details.map((detail, idx) => (
                    <tr key={idx} className="border-b border-gray-200 hover:bg-gray-50">
                      <td className="px-6 py-4 text-gray-800">{detail.item}</td>
                      <td className="px-6 py-4 text-right text-gray-800 font-semibold">{detail.cost.toFixed(3)}</td>
                      <td className="px-6 py-4 text-right text-gray-800 font-semibold">{detail.paid.toFixed(3)}</td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <div className="w-24 bg-gray-200 rounded-full h-2">
                            <div className="bg-orange-500 h-2 rounded-full" style={{ width: `${Math.min(detail.progress * 100, 100)}%` }}></div>
                          </div>
                          <span className="text-sm font-semibold text-gray-700 w-12">{(detail.progress * 100).toFixed(0)}%</span>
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
