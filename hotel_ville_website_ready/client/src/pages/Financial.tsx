import { Link } from "wouter";

export default function Financial() {
  // Budget Distribution Data (Financing Sources)
  const budgetData = [
    { label: "Financement KfW", value: 750000.0, percentage: 56.42, color: "#0066cc" },
    { label: "Subventions Exceptionnelles", value: 508876.52, percentage: 38.27, color: "#ff6600" },
    { label: "Autofinancement", value: 70769.038, percentage: 5.32, color: "#4CAF50" },
  ];

  // Expense Distribution Data (Budget Allocation)
  const expenseDistribution = [
    { item: "Acquisition de bien", cost: 227.5, percentage: 17.1, color: "#0066cc" },
    { item: "Étude géotechnique", cost: 7.021, percentage: 0.53, color: "#ff6600" },
    { item: "Étude et conception", cost: 58.036, percentage: 4.36, color: "#4CAF50" },
    { item: "Suivi et contrôle", cost: 5.712, percentage: 0.43, color: "#9C27B0" },
    { item: "Exécution de travaux", cost: 1031.263, percentage: 77.58, color: "#FF9800" },
  ];

  const expenseData = [
    { item: "Acquisition de bien", cost: 227.5, paid: 227.5, progress: 100 },
    { item: "Étude géotechnique", cost: 7.021, paid: 7.021, progress: 100 },
    { item: "Étude et conception", cost: 58.036, paid: 37.479, progress: 64.6 },
    { item: "Suivi et contrôle", cost: 5.712, paid: 2.285, progress: 40 },
    { item: "Exécution de travaux", cost: 1031.263, paid: 1107575.808, progress: 107.4 },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Navigation */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div className="text-2xl font-bold text-blue-600">
              Hôtel de Ville
            </div>
            <div className="flex gap-6">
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
            <h1 className="text-4xl font-bold mb-4">Informations Financières</h1>
            <p className="text-xl text-blue-100">Analyse détaillée du budget et de l'avancement financier</p>
          </div>
        </section>

        {/* Budget Distribution - Financing Sources */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-blue-600 mb-12 text-center">
              Répartition du Budget Global par Source de Financement
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Visual Representation */}
              <div className="flex justify-center">
                <div className="relative w-64 h-64">
                  <svg viewBox="0 0 200 200" className="w-full h-full">
                    <circle cx="100" cy="100" r="80" fill="none" stroke="#f0f0f0" strokeWidth="40" />
                    <circle
                      cx="100"
                      cy="100"
                      r="80"
                      fill="none"
                      stroke="#0066cc"
                      strokeWidth="40"
                      strokeDasharray={`${(56.42 / 100) * 502.65} 502.65`}
                      transform="rotate(-90 100 100)"
                    />
                    <text x="100" y="105" textAnchor="middle" fontSize="20" fontWeight="bold" fill="#0066cc">
                      56%
                    </text>
                  </svg>
                </div>
              </div>

              {/* Budget Details */}
              <div>
                <div className="space-y-6">
                  {budgetData.map((item, index) => (
                    <div key={index} className="p-6 rounded-lg border-l-4" style={{ borderColor: item.color, backgroundColor: `${item.color}15` }}>
                      <h3 className="text-xl font-bold mb-2" style={{ color: item.color }}>
                        {item.label}
                      </h3>
                      <p className="text-2xl font-bold text-gray-800">
                        {(item.value / 1000).toFixed(2)} mille dinar
                      </p>
                      <p className="text-gray-600 mt-2">
                        {item.percentage}% du budget total
                      </p>
                      <div className="mt-3 w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="h-2 rounded-full"
                          style={{
                            width: `${item.percentage}%`,
                            backgroundColor: item.color,
                          }}
                        />
                      </div>
                    </div>
                  ))}
                  <div className="bg-gray-100 p-6 rounded-lg border-l-4 border-gray-800">
                    <h3 className="text-xl font-bold text-gray-800 mb-2">
                      Budget Global
                    </h3>
                    <p className="text-3xl font-bold text-blue-600">
                      1.329,65 millions dinar
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Budget Distribution - Expense Allocation */}
        <section className="bg-gray-50 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-blue-600 mb-12 text-center">
              Répartition du Budget par Poste de Dépense
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="space-y-4">
                  {expenseDistribution.map((item, index) => (
                    <div key={index} className="p-4 rounded-lg border-l-4" style={{ borderColor: item.color, backgroundColor: `${item.color}15` }}>
                      <div className="flex justify-between items-center mb-2">
                        <h3 className="font-bold text-gray-800">{item.item}</h3>
                        <span className="font-bold" style={{ color: item.color }}>
                          {item.percentage}%
                        </span>
                      </div>
                      <p className="text-gray-600 text-sm">
                        {item.cost.toFixed(3)} mille dinar
                      </p>
                      <div className="mt-2 w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="h-2 rounded-full"
                          style={{
                            width: `${item.percentage}%`,
                            backgroundColor: item.color,
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex justify-center">
                <div className="relative w-64 h-64">
                  <svg viewBox="0 0 200 200" className="w-full h-full">
                    <circle cx="100" cy="100" r="80" fill="none" stroke="#f0f0f0" strokeWidth="40" />
                    <circle
                      cx="100"
                      cy="100"
                      r="80"
                      fill="none"
                      stroke="#FF9800"
                      strokeWidth="40"
                      strokeDasharray={`${(77.58 / 100) * 502.65} 502.65`}
                      transform="rotate(-90 100 100)"
                    />
                    <circle
                      cx="100"
                      cy="100"
                      r="80"
                      fill="none"
                      stroke="#0066cc"
                      strokeWidth="40"
                      strokeDasharray={`${(17.1 / 100) * 502.65} 502.65`}
                      transform={`rotate(${-90 + (77.58 / 100) * 360} 100 100)`}
                    />
                    <text x="100" y="105" textAnchor="middle" fontSize="18" fontWeight="bold" fill="#FF9800">
                      78%
                    </text>
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Financial Progress */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-blue-600 mb-12 text-center">
              Avancement Financier par Poste de Dépense
            </h2>

            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-blue-600 text-white">
                    <th className="border border-gray-300 px-4 py-3 text-left font-bold">Poste de Dépense</th>
                    <th className="border border-gray-300 px-4 py-3 text-right font-bold">Coût Prévu</th>
                    <th className="border border-gray-300 px-4 py-3 text-right font-bold">Paiement Effectué</th>
                    <th className="border border-gray-300 px-4 py-3 text-right font-bold">Taux d'Avancement</th>
                  </tr>
                </thead>
                <tbody>
                  {expenseData.map((row, index) => (
                    <tr key={index} className={index % 2 === 0 ? "hover:bg-gray-50" : "hover:bg-gray-50 bg-gray-50"}>
                      <td className="border border-gray-300 px-4 py-3 font-medium">{row.item}</td>
                      <td className="border border-gray-300 px-4 py-3 text-right">{row.cost.toFixed(3)}</td>
                      <td className="border border-gray-300 px-4 py-3 text-right">{row.paid.toFixed(3)}</td>
                      <td className="border border-gray-300 px-4 py-3 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <div className="w-24 bg-gray-200 rounded-full h-2">
                            <div
                              className={`h-2 rounded-full ${
                                row.progress === 100
                                  ? "bg-green-500"
                                  : row.progress >= 80
                                  ? "bg-orange-500"
                                  : "bg-yellow-500"
                              }`}
                              style={{ width: `${row.progress}%` }}
                            />
                          </div>
                          <span className="font-bold text-gray-800 w-12 text-right">
                            {row.progress.toFixed(1)}%
                          </span>
                        </div>
                      </td>
                    </tr>
                  ))}
                  <tr className="bg-blue-100">
                    <td className="border border-gray-300 px-4 py-3 font-bold text-blue-600">TOTAL</td>
                    <td className="border border-gray-300 px-4 py-3 text-right font-bold text-blue-600">
                      1.329,539
                    </td>
                    <td className="border border-gray-300 px-4 py-3 text-right font-bold text-blue-600">
                      1.237,736
                    </td>
                    <td className="border border-gray-300 px-4 py-3 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <div className="w-24 bg-gray-200 rounded-full h-2">
                          <div
                            className="h-2 rounded-full bg-blue-600"
                            style={{ width: "93.1%" }}
                          />
                        </div>
                        <span className="font-bold text-blue-600 w-12 text-right">
                          93.1%
                        </span>
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* --- Section AJOUTÉE: Travaux Supplémentaires --- */}
            <div className="mt-8 p-6 bg-orange-50 border-l-8 border-orange-500 rounded-r-xl shadow-md">
              <div className="flex items-center mb-4">
                <span className="text-2xl mr-3">⚠️</span>
                <h4 className="text-xl font-bold text-orange-900 uppercase">Avis d'augmentation des travaux</h4>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-4 rounded-lg shadow-sm border border-orange-100">
                  <p className="text-xs text-orange-600 font-bold uppercase mb-1">Montant de la hausse</p>
                  <p className="text-2xl font-black text-gray-800">79.317 <span className="text-sm font-medium">mDT</span></p>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-sm border border-orange-100">
                  <p className="text-xs text-orange-600 font-bold uppercase mb-1">Ratio / Travaux Initiaux</p>
                  <p className="text-2xl font-black text-orange-600">7.69%</p>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-sm border border-orange-100">
                  <p className="text-xs text-orange-600 font-bold uppercase mb-1">Ratio / Budget Total</p>
                  <p className="text-2xl font-black text-green-700">5.97%</p>
                </div>
              </div>
            </div>
            {/* --- Fin de la section ajoutée --- */}

            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
              <div className="bg-white rounded-lg shadow-lg p-8 border-t-4 border-blue-600">
                <h3 className="text-lg font-bold text-gray-800 mb-2">Budget Total</h3>
                <p className="text-3xl font-bold text-blue-600">1.329,65 M</p>
                <p className="text-gray-600 mt-2">Millions de dinars</p>
              </div>
              <div className="bg-white rounded-lg shadow-lg p-8 border-t-4 border-orange-500">
                <h3 className="text-lg font-bold text-gray-800 mb-2">Dépensé</h3>
                <p className="text-3xl font-bold text-orange-500">1.237,74 M</p>
                <p className="text-gray-600 mt-2">Millions de dinars</p>
              </div>
              <div className="bg-white rounded-lg shadow-lg p-8 border-t-4 border-green-600">
                <h3 className="text-lg font-bold text-gray-800 mb-2">Avancement</h3>
                <p className="text-3xl font-bold text-green-600">93,09%</p>
                <p className="text-gray-600 mt-2">Du projet</p>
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