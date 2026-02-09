import { useState } from "react";
import { Link } from "wouter";
import { ChevronLeft, ChevronRight } from "lucide-react";

const images = [
  { src: "/progress_01.jpg", date: "Février 2025" },
  { src: "/progress_02.jpg", date: "Mars 2025" },
  { src: "/progress_03.jpg", date: "Mars 2025" },
  { src: "/progress_04.jpg", date: "Avril 2025" },
  { src: "/progress_05.jpg", date: "Avril 2025" },
  { src: "/Messenger_creation_3E2EF049-D003-4D51-AF03-FD03FCEB0DC6.jpg", date: "Mai 2025" },
  { src: "/Messenger_creation_E951C8DA-D4B8-4159-9C79-945A6B71563F.jpg", date: "Mai 2025" },
  { src: "/Messenger_creation_5B3C02FF-2990-4039-B06B-26AC017DE1C5.jpg", date: "Mai 2025" },
  { src: "/Messenger_creation_4013E366-2381-4369-94AB-D198C727A4C3.jpg", date: "Mai 2025" },
  { src: "/Messenger_creation_19292B33-34C1-4331-AFFF-C378CD1F0624.jpg", date: "Juin 2025" },
  { src: "/Messenger_creation_02323D73-772C-43A1-9E86-A37626101C0F.jpg", date: "Juin 2025" },
  { src: "/Messenger_creation_E5B2FDAC-B2CF-4891-B07F-2AD055F98D58.jpg", date: "Juin 2025" },
  { src: "/Messenger_creation_1E793515-9DFA-462A-ACD1-47F6AFBB3A6F.jpg", date: "Juillet 2025" },
  { src: "/Messenger_creation_B279240A-BE1C-4344-BC8C-DE5C473CED4F.jpg", date: "Juillet 2025" },
  { src: "/Messenger_creation_F510C03D-B916-4592-B048-65850EF4DC30.jpg", date: "Juillet 2025" },
  { src: "/Messenger_creation_8EB66810-DA2F-4F9C-81D9-F465A3CF1060.jpg", date: "Juillet 2025" },
  { src: "/Messenger_creation_BE4ABCFC-F671-4865-AF2E-0838A4A442BD.jpg", date: "Juillet 2025" },
  { src: "/progress_06.jpg", date: "Août 2025" },
  { src: "/progress_07.jpg", date: "Septembre 2025" },
  { src: "/progress_08.jpg", date: "Septembre 2025" },
  { src: "/progress_09.jpg", date: "Octobre 2025" },
  { src: "/progress_10.jpg", date: "Octobre 2025" },
  { src: "/progress_11.jpg", date: "Novembre 2025" },
  { src: "/progress_12.jpg", date: "Décembre 2025" },
  { src: "/progress_13.jpg", date: "Décembre 2025" },
  { src: "/progress_14.jpg", date: "janvier 2025" },
  { src: "/progress_14.jpg", date: "janvier 2026" },
];

export default function ProgressHV() {
  const [selectedIndex, setSelectedIndex] = useState(0);

  const nextImage = () => {
    setSelectedIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setSelectedIndex((prev) => (prev - 1 + images.length) % images.length);
  };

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
            <h1 className="text-4xl font-bold mb-4">Progression des Travaux</h1>
            <p className="text-xl text-blue-100">Suivi chronologique de la construction</p>
          </div>
        </section>

        {/* Gallery Viewer */}
        <section className="py-12">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Main Image */}
            <div className="mb-8">
              <div className="relative bg-gray-100 rounded-lg overflow-hidden shadow-2xl">
                <img 
                  src={images[selectedIndex].src} 
                  alt={`Image ${selectedIndex + 1}`}
                  className="w-full h-auto object-contain max-h-96 md:max-h-[600px]"
                />
                
                {/* Navigation Buttons */}
                <button
                  onClick={prevImage}
                  className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full transition"
                  aria-label="Image précédente"
                >
                  <ChevronLeft size={24} />
                </button>
                <button
                  onClick={nextImage}
                  className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full transition"
                  aria-label="Image suivante"
                >
                  <ChevronRight size={24} />
                </button>

                {/* Image Counter */}
                <div className="absolute bottom-4 right-4 bg-black/70 text-white px-4 py-2 rounded-full text-sm font-medium">
                  {selectedIndex + 1} / {images.length}
                </div>
              </div>

              {/* Date Info */}
              <div className="mt-6 text-center">
                <p className="text-2xl font-bold text-blue-600 mb-2">
                  {images[selectedIndex].date}
                </p>
                <p className="text-gray-600">
                  Cliquez sur les images ci-dessous ou utilisez les flèches pour naviguer
                </p>
              </div>
            </div>

            {/* Thumbnail Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedIndex(index)}
                  className={`relative overflow-hidden rounded-lg transition transform hover:scale-105 ${
                    selectedIndex === index 
                      ? "ring-4 ring-orange-500 scale-105" 
                      : "ring-2 ring-gray-200"
                  }`}
                >
                  <img 
                    src={image.src} 
                    alt={`Vignette ${index + 1}`}
                    className="w-full h-20 object-cover"
                  />
                  <div className="absolute inset-0 bg-black/0 hover:bg-black/20 transition" />
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Timeline Info */}
        <section className="bg-gray-50 py-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-blue-600 mb-12 text-center">
              Chronologie du Projet
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white p-8 rounded-lg shadow">
                <h3 className="text-xl font-bold text-orange-500 mb-4">Démarrage</h3>
                <p className="text-gray-700 mb-2">
                  <strong>Date de début :</strong> 24 février 2025
                </p>
                <p className="text-gray-700">
                  Les travaux de préparation et de mise en place du chantier ont débuté selon le calendrier prévu.
                </p>
              </div>
              <div className="bg-white p-8 rounded-lg shadow">
                <h3 className="text-xl font-bold text-orange-500 mb-4">État Actuel</h3>
                <p className="text-gray-700 mb-2">
                  <strong>Mois actuel :</strong> janvier 2026
                </p>
                <p className="text-gray-700">
                  Le projet prét a assurer l'ensemble des services publics aux citoyens  .
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Statistics */}
        <section className="py-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-blue-600 mb-12 text-center">
              Galerie Complète
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div className="bg-blue-50 p-8 rounded-lg">
                <div className="text-4xl font-bold text-blue-600 mb-2">{images.length}</div>
                <p className="text-gray-700 font-medium">Images de progression</p>
              </div>
              <div className="bg-orange-50 p-8 rounded-lg">
                <div className="text-4xl font-bold text-orange-500 mb-2">9</div>
                <p className="text-gray-700 font-medium">Mois de suivi</p>
              </div>
              <div className="bg-green-50 p-8 rounded-lg">
                <div className="text-4xl font-bold text-green-600 mb-2">100%</div>
                <p className="text-gray-700 font-medium">Documentation complète</p>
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