import { Link } from "wouter";

// 1. Definition of TypeScript Interface
interface FinancialDetail {
  item: string;
  cost: number;
  paid: number;
  progress: number;
}

export default function MaterielPropreteFinancial() {
  // 2. Data Array (Standardized numbers)
  const details: FinancialDetail[] = [
    { 
      item: "Acquisitions Camion Nacelle Tractopelle JCB", 
      cost: 275.000, 
      paid: 275.000, 
      progress: 1.0 
    },
    { 
      item: "Acquisitions Camion a Benne Basculante", 
      cost: 130.000, 
      paid: 130.000, 
      progress: 1.0 
    },
    { 
      item: "Tracteur", 
      cost: 61.000, 
      paid: 61.000, 
      progress: 1.0 
    }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Header Section */}
      <header className="bg-blue-600 text-white py-4 border-b-4 border-orange-500">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <img src="/kfw-logo.jpg" alt="KfW Logo" className="h-14 object-contain" />
            </div>
            <div className="flex flex-col items-center">
              <img src="/tunisia-flag.svg" alt="Tunisian Flag" className="h-8 mb-1" />
              <h1 className="text-xl font-bold uppercase tracking-wider">Republique Tunisienne</h1>
            </div>
            <div className="flex items-center">
              <img src="/commune-logo.jpg" alt="Commune Logo" className="h-16 object-contain" />
            </div>
          </div>
        </div>
      </header>

      {/* Navigation Bar */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="text-xl font-bold text-blue-600">Projets FICOL 1</div>
          <div className="flex gap-6">
            <Link href="/" className="text-gray-600 hover:text-blue-600 font-medium">Accueil</Link>
            <Link href="/projects" className="text-gray-600 hover:text-blue-600 font-medium">Projets</Link>
            <Link href="/materiel-proprete-financial" className="text-blue-600 font-bold border-b-2 border-blue-600">Finances</Link>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1 bg-gray-50 py-12">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-extrabold text-blue-800 mb-8 uppercase">Suivi Financier</h2>

          {/* Cards Summary */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-blue-500">
              <p className="text-xs text-gray-500 uppercase font-bold">Budget Total</p>
              <p className="text-2xl font-black text-blue-600">466.000 TND</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-green-500">
              <p className="text-xs text-gray-500 uppercase font-bold">Total Paye</p>
              <p className="text-2xl font-black text-green-600">466.000 TND</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-orange-500">
              <p className="text-xs text-gray-500 uppercase font-bold">Avancement</p>
              <p className="text-2xl font-black text-orange-600">100%</p>
            </div>
          </div>

          {/* Data Table */}
          <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-200">
            <table className="w-full text-left">
              <thead className="bg-gray-800 text-white text-[10px] uppercase tracking-widest">
                <tr>
                  <th className="p-4">Designation du Materiel</th>
                  <th className="p-4 text-center">Cout (TND)</th>
                  <th className="p-4 text-center">Montant Paye</th>
                  <th className="p-4 text-center">Progression</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-sm">
                {details.map((row, index) => (
                  <tr key={index} className="hover:bg-blue-50 transition-colors">
                    <td className="p-4 font-semibold text-gray-700">{row.item}</td>
                    <td className="p-4 text-center font-mono">{row.cost.toFixed(3)}</td>
                    <td className="p-4 text-center font-mono text-green-600">{row.paid.toFixed(3)}</td>
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="flex-1 bg-gray-200 rounded-full h-1.5">
                          <div 
                            className="bg-blue-600 h-1.5 rounded-full" 
                            style={{ width: `${row.progress * 100}%` }}
                          ></div>
                        </div>
                        <span className="text-[10px] font-bold text-blue-700">{row.progress * 100}%</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      {/* Footer Section */}
      <footer className="bg-gray-900 text-white py-10">
        <div className="max-w-7xl mx-auto px-4 text-center text-gray-500 text-xs">
          <p>© 2025 FICOL 1 - Commune Ouechtata-Jmila. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

