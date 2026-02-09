import { useState } from "react";
import { Link } from "wouter";
import { ChevronLeft, ChevronRight } from "lucide-react";

const images = [
  { src: "/pac_01.jpg", date: "Juin 2025" },
  { src: "/pac_02.jpg", date: "Août 2025" },
  { src: "/pac_03.jpg", date: "Octobre 2025" },
  { src: "/pac_04.jpg", date: "Novembre 2025" },
  { src: "/pac_05.jpg", date: "Décembre 2025" },
  { src: "/pac_07.jpg", date: "Décembre 2025" },
  { src: "/pac_06.jpg", date: " Décembre 2025" },
  { src: "/pac_08.jpg", date: "Janvier 2026" },
  { src: "/pac_09.jpg", date: "Janvier 2026" },
  { src: "/pac_10.jpg", date: "Janvier 2026" },
   { src: "/pac_11.jpg", date: "Janvier 2026" },
];

export default function ParcGallery() {
  const [selectedIndex, setSelectedIndex] = useState(0);

  const nextImage = () => {
    setSelectedIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setSelectedIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Navigation - Liens corrigés pour le Parc */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div className="text-2xl font-bold text-blue-600">
              Parc Municipal
            </div>
            <div className="flex gap-6">
              <Link href="/" className="text-gray-700 hover:text-blue-600 font-medium">
                Accueil
              </Link>
              <Link href="/parc-about" className="text-gray-700 hover:text-blue-600 font-medium">
                Projet
              </Link>
              <Link href="/parc-gallery" className="text-gray-700 hover:text-blue-600 font-medium">
                Progression
              </Link>
              <Link href="/parc-financial" className="text-gray-700 hover:text-blue-600 font-medium">
                Finances
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl font-bold mb-4">Progression des Travaux - Parc Municipal</h1>
            <p className="text-xl text-blue-100 italic">
              Le projet est en cours d'exécution.
            </p>
          </div>
        </section>

        {/* Gallery Viewer */}
        <section className="py-12 bg-gray-50">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="relative bg-white p-2 rounded-2xl shadow-2xl overflow-hidden group">
              <div className="aspect-video relative overflow-hidden rounded-xl bg-gray-200">
                <img
                  src={images[selectedIndex].src}
                  alt={`Parc Image ${selectedIndex + 1}`}
                  className="w-full h-full object-contain transition-all duration-500"
                />
                
                <button onClick={prevImage} className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black text-white p-3 rounded-full transition shadow-lg opacity-0 group-hover:opacity-100">
                  <ChevronLeft size={28} />
                </button>
                <button onClick={nextImage} className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black text-white p-3 rounded-full transition shadow-lg opacity-0 group-hover:opacity-100">
                  <ChevronRight size={28} />
                </button>

                <div className="absolute bottom-4 right-4 bg-black/70 text-white px-4 py-2 rounded-full text-sm font-medium">
                  {selectedIndex + 1} / {images.length}
                </div>
              </div>

              <div className="mt-6 text-center">
                <p className="text-2xl font-bold text-blue-600 mb-2">{images[selectedIndex].date}</p>
                <p className="text-gray-600">Suivi visuel de l'aménagement du dépôt municipal</p>
              </div>
            </div>

            {/* Thumbnails Grid */}
            <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-3 mt-8">
              {images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedIndex(index)}
                  className={`aspect-square rounded-lg overflow-hidden border-2 transition transform hover:scale-105 ${
                    selectedIndex === index ? "border-blue-600 ring-2 ring-blue-100" : "border-transparent opacity-60"
                  }`}
                >
                  <img src={image.src} alt="thumbnail" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Chronology Section */}
        <section className="py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-blue-600 mb-10 text-center">Chronologie du Projet</h2>
            <div className="space-y-6 text-center">
              <div className="bg-white p-6 rounded-xl border-l-4 border-blue-600 shadow-sm inline-block">
                <h3 className="text-lg font-bold text-gray-900">État de livraison</h3>
                <p className="text-gray-600 mt-2">
                  Le projet est en cours d'exécution l'etat d'aveancement 60%.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-gray-900 text-white py-10 mt-auto">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-gray-400">&copy; 2026 Commune d'Ouechtata-Jmila - Parc Municipal.</p>
        </div>
      </footer>
    </div>
  );
}