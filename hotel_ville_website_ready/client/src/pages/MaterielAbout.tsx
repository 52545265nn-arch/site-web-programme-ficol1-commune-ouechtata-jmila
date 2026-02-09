import { useState } from "react";
import { Link } from "wouter";

export default function MaterielAbout() {
  // State to manage the selected image for the Lightbox
  const [selectedImg, setSelectedImg] = useState<string | null>(null);

  const images = [
    { src: "/materiel-proprete.png", alt: "Main Equipment" },
    { src: "/matr2.jpg", alt: "Equipment Side View" },
    { src: "/matr3.jpg", alt: "Equipment Front View" },
    { src: "/matr4.jpg", alt: "Maintenance Details" },
    { src: "/matr5.jpg", alt: "Operational View" }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* Header */}
      <header className="bg-blue-600 text-white py-6 shadow-md border-b-4 border-orange-500">
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
          <img src="/kfw-logo.jpg" alt="KfW" className="h-16 bg-white p-1 rounded" />
          <h1 className="text-2xl font-bold uppercase">Republique Tunisienne</h1>
          <img src="/commune-logo.jpg" alt="Commune" className="h-16 bg-white p-1 rounded" />
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-white border-b sticky top-0 z-50 shadow-sm px-4 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="text-xl font-black text-blue-700">FICOL 1</div>
          <div className="flex gap-6 font-semibold">
            <Link href="/" className="text-gray-600 hover:text-blue-600">Accueil</Link>
            <Link href="/projects" className="text-gray-600 hover:text-blue-600">Projets</Link>
            <Link href="/materiel-proprete-financial" className="text-gray-600 hover:text-blue-600">Finances</Link>
          </div>
        </div>
      </nav>

      <main className="flex-1 max-w-7xl mx-auto px-4 py-12">
        <h2 className="text-3xl font-black text-blue-900 mb-8 uppercase text-center tracking-tighter">
          Technical Equipment Gallery
        </h2>

        {/* The Grid Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((img, index) => (
            <div 
              key={index}
              onClick={() => setSelectedImg(img.src)}
              className="group cursor-pointer rounded-2xl overflow-hidden border-2 border-white shadow-lg h-72 relative"
            >
              <img 
                src={img.src} 
                alt={img.alt} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors flex items-center justify-center">
                <span className="bg-white/90 text-blue-600 px-4 py-2 rounded-full font-bold opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-4 group-hover:translate-y-0">
                  Click to Expand
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox Modal - Appears when an image is clicked */}
        {selectedImg && (
          <div 
            className="fixed inset-0 bg-black/90 z-[100] flex items-center justify-center p-4"
            onClick={() => setSelectedImg(null)}
          >
            <button className="absolute top-6 right-6 text-white text-4xl font-bold">&times;</button>
            <img 
              src={selectedImg} 
              alt="Expanded view" 
              className="max-w-full max-h-[90vh] rounded-lg shadow-2xl animate-in zoom-in duration-300"
            />
          </div>
        )}
      </main>

      <footer className="bg-gray-900 text-white py-8 text-center text-xs opacity-60">
        <p>&copy; 2026 FICOL 1 Project - Commune Ouechtata-Jmila.</p>
      </footer>
    </div>
  );
}