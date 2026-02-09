import { Link } from "wouter";

interface ApplicationData {
  designation: string;
  price: number;
  progression: string;
  status: string;
}

export default function ApplicationsFinancial() {
  const applications: ApplicationData[] = [
    { designation: "Logiciel GRB (Gestion des Ressources Budgétaires)", price: 10500.000, progression: "100%", status: "Payé" },
    { designation: "Logiciel Makatib (Bureau d'ordre)", price: 5600.000, progression: "100%", status: "Payé" },
    { designation: "Logiciel Makhzoun (Gestion des Stocks)", price: 8700.000, progression: "100%", status: "Payé" },
    { designation: "Logiciel Mankoulet (Gestion du Patrimoine)", price: 7300.000, progression: "100%", status: "Payé" },
    { designation: "Centre de service (Support technique)", price: 3500.000, progression: "100%", status: "Payé" },
    { designation: "Logiciel GesParc (Gestion du Parc Mobile)", price: 1737.600, progression: "100%", status: "Payé" }
  ];

  const totalAmount = 37337.600;

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <nav className="bg-white border-b shadow-sm px-6 py-4 flex justify-between items-center sticky top-0 z-50">
        <div className="text-xl font-black text-blue-700 uppercase tracking-tighter">
          FICOL 1 - Financial Status
        </div>
        <div className="flex gap-6 font-bold text-sm">
          <Link href="/" className="text-gray-600 hover:text-blue-600">Accueil</Link>
          <Link href="/projects" className="text-gray-600 hover:text-blue-600">Projets</Link>
          <Link href="/applications-financial" className="text-blue-600 border-b-2 border-blue-600">Finances</Link>
        </div>
      </nav>

      <main className="flex-1 max-w-6xl mx-auto w-full px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-black text-gray-900 uppercase mb-2">Suivi Financier & Réalisation</h2>
          <div className="h-1.5 w-20 bg-green-500 mx-auto mt-4 rounded-full"></div>
        </div>

        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-200">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-blue-800 text-white uppercase text-xs tracking-widest">
                <th className="p-5">Designation</th>
                <th className="p-5 text-right">Prix (TND)</th>
                <th className="p-5 text-center">Progression</th>
                <th className="p-5 text-center">Statut</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {applications.map((item, index) => (
                <tr key={index} className="hover:bg-gray-50 transition-colors">
                  <td className="p-5 font-semibold text-gray-700 text-sm">{item.designation}</td>
                  <td className="p-5 text-right font-mono font-bold text-blue-600">
                    {item.price.toLocaleString('fr-FR', { minimumFractionDigits: 3 })}
                  </td>
                  <td className="p-5 text-center">
                    <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-black">
                      {item.progression}
                    </span>
                  </td>
                  <td className="p-5 text-center">
                    <span className="text-green-600 font-bold text-xs uppercase italic">
                      {item.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="bg-gray-900 text-white">
                <td className="p-6 font-black uppercase">Total Général</td>
                <td className="p-6 text-right font-mono font-black text-xl text-orange-400">
                  {totalAmount.toLocaleString('fr-FR', { minimumFractionDigits: 3 })} TND
                </td>
                <td colSpan={2} className="p-6 text-center font-black text-green-400 text-lg uppercase">
                  Terminé 100%
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </main>

      <footer className="bg-gray-100 py-6 border-t mt-auto">
        <div className="text-center text-[10px] text-gray-400 uppercase">
          &copy; 2026 Project commune ouchtata-jmila programme FICOL 1 - 
        </div>
      </footer>
    </div>
  );
}