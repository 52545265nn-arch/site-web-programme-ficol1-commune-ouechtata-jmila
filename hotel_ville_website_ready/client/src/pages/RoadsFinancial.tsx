import { Link } from "wouter";

export default function RoadsFinancial() {
  const lots = [
    {
      name: "Lot 1",
      estimationInitiale: 1658800.5,
      paiements: 1639480.528,
      avancementExecution: 100,
      avancementFinancier: 98.835
    },
    {
      name: "Lot 2",
      estimationInitiale: 1353030,
      paiements: 1352047.298,
      avancementExecution: 100,
      avancementFinancier: 99.92
    },
    {
      name: "Lot 3",
      estimationInitiale: 1316867.864,
      paiements: 1316867.864,
      avancementExecution: 102.73,
      avancementFinancier: 100,
      depassement: 2.70
    }
  ];

  const etude = {
    cout: 20340,
    paiements: 14125.5,
    avancement: (14125.5 / 20340) * 100
  };

  const totalEstimation = lots.reduce((sum, lot) => sum + lot.estimationInitiale, 0);
  const totalPaiements = lots.reduce((sum, lot) => sum + lot.paiements, 0);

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
              <Link href="/roads-about" className="text-gray-700 hover:text-blue-600 font-medium">Projet</Link>
              <Link href="/roads-pistes" className="text-gray-700 hover:text-blue-600 font-medium">Pistes</Link>
              <a href="#" className="text-gray-700 hover:text-blue-600 font-medium">Finances</a>
            </div>
          </div>
        </div>
      </nav>

      <section className="flex-1 py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-blue-600 mb-8">Suivi Financier</h1>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-sm text-gray-500 mb-2">Budget Total</h3>
              <p className="text-3xl font-bold text-blue-600">{(totalEstimation / 1000).toFixed(2)} K TND</p>
            </div>
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-sm text-gray-500 mb-2">Paiements Effectués</h3>
              <p className="text-3xl font-bold text-green-600">{(totalPaiements / 1000).toFixed(2)} K TND</p>
            </div>
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-sm text-gray-500 mb-2">Avancement Financier</h3>
              <p className="text-3xl font-bold text-orange-600">{((totalPaiements / totalEstimation) * 100).toFixed(2)}%</p>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6 mb-8">
            <h2 className="text-2xl font-bold text-blue-600 mb-6">Étude de Projet</h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="border-l-4 border-blue-600 pl-4">
                <p className="text-gray-600 text-sm">Coût</p>
                <p className="text-2xl font-bold text-blue-600">{(etude.cout / 1000).toFixed(2)} K TND</p>
              </div>
              <div className="border-l-4 border-green-600 pl-4">
                <p className="text-gray-600 text-sm">Paiements</p>
                <p className="text-2xl font-bold text-green-600">{(etude.paiements / 1000).toFixed(2)} K TND</p>
              </div>
              <div className="border-l-4 border-orange-600 pl-4">
                <p className="text-gray-600 text-sm">Avancement</p>
                <p className="text-2xl font-bold text-orange-600">{etude.avancement.toFixed(2)}%</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow overflow-hidden">
            <h2 className="text-2xl font-bold text-blue-600 p-6 border-b">Détails par Lot</h2>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-blue-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-sm font-bold text-blue-600">Lot</th>
                    <th className="px-6 py-3 text-left text-sm font-bold text-blue-600">Budget (K TND)</th>
                    <th className="px-6 py-3 text-left text-sm font-bold text-blue-600">Paiements (K TND)</th>
                    <th className="px-6 py-3 text-left text-sm font-bold text-blue-600">Exécution %</th>
                    <th className="px-6 py-3 text-left text-sm font-bold text-blue-600">Financier %</th>
                  </tr>
                </thead>
                <tbody>
                  {lots.map((lot, idx) => (
                    <tr key={idx} className={idx % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                      <td className="px-6 py-4 font-bold text-gray-800">{lot.name}</td>
                      <td className="px-6 py-4 text-gray-700">{(lot.estimationInitiale / 1000).toFixed(2)}</td>
                      <td className="px-6 py-4 text-gray-700">{(lot.paiements / 1000).toFixed(2)}</td>
                      <td className="px-6 py-4">
                        <span className="inline-block bg-blue-100 text-blue-800 px-3 py-1 rounded font-bold">
                          {lot.avancementExecution.toFixed(2)}%
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="inline-block bg-green-100 text-green-800 px-3 py-1 rounded font-bold">
                          {lot.avancementFinancier.toFixed(2)}%
                        </span>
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
