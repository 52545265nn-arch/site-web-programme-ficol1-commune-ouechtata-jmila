import { Link } from "wouter";
import { useState } from "react";

interface Piste {
  name: string;
  length: string;
  url: string;
}

interface PistesData {
  [key: string]: Piste[];
}

export default function RoadsPistes() {
  const [selectedLot, setSelectedLot] = useState("Lot 1");

  const pistes: PistesData = {
    "Lot 1": [
      { name: "Alghomd", length: "771.32 m", url: "https://www.mapillary.com/app/?lat=36.9571861&lng=8.9884564&z=17&pKey=1060881819147103&focus=photo" },
      { name: "Al Makess", length: "84.75 m", url: "https://www.mapillary.com/app/?lat=36.94332750000001&lng=8.982686100000024&z=17&pKey=763752779685490&focus=photo" },
      { name: "Douar Araifia", length: "333.42 m + 60 m ext", url: "https://www.mapillary.com/app/?lat=36.94156340000001&lng=8.984322600000041&z=17&pKey=1479323489752564&focus=photo" },
      { name: "Arayfiya Hmaidiya", length: "146.53 m", url: "https://www.mapillary.com/app/?lat=36.9422317&lng=8.9829848&z=17&focus=photo&pKey=1387674482673648" },
      { name: "Hdeylia Taref", length: "361.81 m", url: "https://www.mapillary.com/app/user/nsibimed?lat=36.9253099&lng=8.971707400000014&z=17&focus=photo&pKey=1523917282010831" },
      { name: "Sabalet Aziza Lgsar", length: "476 m", url: "https://www.mapillary.com/app/user/nsibimed?lat=36.88554149999999&lng=8.998128700000052&z=17&pKey=1663368968380171&focus=photo" },
      { name: "Ain Dam Boudellaa", length: "365 m", url: "https://www.mapillary.com/app/user/nsibimed?lat=36.935203200000004&lng=9.003254800000036&z=19.206064999663436&pKey=831082419445702&focus=photo" },
      { name: "Al Mnajlia Al Guasmia", length: "141.60 m", url: "https://www.mapillary.com/app/user/nsibimed?lat=36.939334086115124&lng=9.009415868417022&z=17.85046215043578&pKey=1475126083873404&focus=photo" },
      { name: "Radar Bougarnouna", length: "308.89 m + 130 m ext", url: "https://www.mapillary.com/app/?lat=36.942417&lng=9.0183069&z=17&focus=photo&pKey=26249648204637535" },
      { name: "Al Garya Salem Ben Hadda", length: "63 m", url: "https://www.mapillary.com/app/user/nsibimed?lat=36.941914299999965&lng=9.017667300000085&z=17&pKey=1153214689639456&focus=photo" },
    ],
    "Lot 2": [
      { name: "Ibrahim Ben Kilani", length: "803 m", url: "https://www.mapillary.com/app/user/nsibimed?lat=36.93712570000001&lng=9.020347499999957&z=17&pKey=367331116236241&focus=photo" },
      { name: "Mohamed Ben Khadouja", length: "1016 m", url: "https://www.mapillary.com/app/user/nsibimed?lat=36.913856198641994&lng=9.1552504&z=17&pKey=961520525764974&focus=photo" },
      { name: "Doua El Henchir", length: "1170 m", url: "https://www.mapillary.com/app/user/nsibimed?lat=36.89510809999999&lng=9.130362699999978&z=17&pKey=877746091071066&focus=photo" },
    ],
    "Lot 3": [
      { name: "Al Araibia", length: "984 m + 90 m ext", url: "https://www.mapillary.com/app/user/nsibimed?lat=36.993108500000005&lng=9.144194499999912&z=19.9&pKey=1253100435988794&focus=photo" },
      { name: "Etfefhia", length: "613 m", url: "https://www.mapillary.com/app/user/nsibimed?lat=36.948084803827&lng=9.214955099999088&z=17&pKey=1763235750869130&focus=photo" },
      { name: "Alzouainia", length: "1107 m", url: "https://www.mapillary.com/app/user/nsibimed?lat=36.969331600000004&lng=9.09811650000006&z=19.119770632954154&pKey=911440524447573&focus=photo" },
    ]
  };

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
              <a href="#" className="text-gray-700 hover:text-blue-600 font-medium">Pistes</a>
              <Link href="/roads-financial" className="text-gray-700 hover:text-blue-600 font-medium">Finances</Link>
            </div>
          </div>
        </div>
      </nav>

      <section className="flex-1 py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-blue-600 mb-8">Visualisation des Pistes - Mapillary 3D</h1>
          
          <div className="flex gap-4 mb-8">
            {["Lot 1", "Lot 2", "Lot 3"].map(lot => (
              <button
                key={lot}
                onClick={() => setSelectedLot(lot)}
                className={`px-6 py-2 rounded font-bold transition ${
                  selectedLot === lot
                    ? "bg-blue-600 text-white"
                    : "bg-white text-blue-600 border-2 border-blue-600 hover:bg-blue-50"
                }`}
              >
                {lot}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {pistes[selectedLot]?.map((piste: Piste, idx: number) => (
              <div key={idx} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition">
                <div className="p-6">
                  <h3 className="text-xl font-bold text-blue-600 mb-2">{piste.name}</h3>
                  <p className="text-gray-600 mb-4">Longueur: {piste.length}</p>
                  <a
                    href={piste.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block bg-orange-500 text-white px-6 py-2 rounded font-bold hover:bg-orange-600 transition"
                  >
                    Voir sur Mapillary 3D →
                  </a>
                </div>
              </div>
            ))}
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
