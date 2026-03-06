import { useState, useEffect } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Auto-slide effect
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % 27);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      {/* Header Section */}
      <header className="bg-white border-b border-gray-100 py-4">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
          <img src="/tunisia-flag.svg" alt="tunisia-flag" className="h-16 md:h-20 object-contain" />
          <img src="/Logo-ministere.png" alt="Ministère" className="h-16 md:h-20 object-contain" />
          <img src="/Logo-gouvernera.png" alt="Gouvernorat" className="h-16 md:h-20 object-contain" />
          <div className="flex flex-col items-center">
            <img src="/commune-logo.jpg" alt="Commune" className="h-16 md:h-20 object-contain" />
            <span className="text-blue-900 font-bold text-xs mt-1 uppercase tracking-tighter">Commune Ouechtata-Jmila</span>
          </div>
          <img src="/Logo-cpscL.jpg" alt="CPSCL" className="h-16 md:h-20 object-contain" />
          <img src="/kfw-logo.jpg" alt="KfW" className="h-16 md:h-20 object-contain" />
        </div>
      </header>

      {/* Hero & Slideshow Section */}
      <section className="relative bg-blue-900 overflow-hidden">
        <div className="container mx-auto px-4 py-12 lg:py-20 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            
            {/* Left Content */}
            <div className="w-full lg:w-1/2 text-center lg:text-left">
              <motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  className="inline-block px-4 py-1.5 bg-orange-500 text-white font-bold"
>
 Les projets de la commune d'Ouechtata-Jmila, financés par la KfW dans le cadre du programme FICOL 1
</motion.div>

{/* Le nouveau cadre bleu - placé en dessous */}
<div className="mt-4 p-3 bg-blue-100 border-l-4 border-blue-500 rounded-sm max-w-lg">
  <p className="text-2xl font-bold text-blue-600 mb-3 whitespace-pre-line">
{`les projets sont construction d'un Hôtel de Ville / 
construction d'un parc municipal / 
acquisition de matériel roulant / 
réhabilitation des voiries / 
mise en service des applications administratives.
Les projets de la Commune de Ouechtata-Jmila constituent des projets de développement majeur. Ils témoignent d'un engagement fort envers le développement infrastructurel et administratif de la commune.
Détails des projets :
Hôtel de Ville : SOGETRA (Kamel Soltani)
Réhabilitation de la voirie (lots 1 et 3) : ISB (Nabih Krayem)
Réhabilitation de la voirie (lot 2) : SOGETRA (Lotfi Aouadi)
Parc municipal : Ste Taher Mansouri
Suivi et contrôle (Infrastructure) : BEces
Suivi et contrôle (Bâtiment civil) : Asista`}
</p>
</div>
            </div>

            {/* Right Slideshow - ENLARGED */}
            <div className="w-full lg:w-1/2">
              <div className="relative aspect-[21/9] md:aspect-[16/9] lg:aspect-[4/3] bg-black rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white/10 group">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={currentSlide}
                    src={`/assets/p${currentSlide + 1}.jpg`}
                    initial={{ opacity: 0, scale: 1.1 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.8 }}
                    className="w-full h-full object-cover"
                    alt={`Chantier ${currentSlide + 1}`}
                  />
                </AnimatePresence>
                
                {/* Overlay Info */}
                <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/80 to-transparent">
                  <p className="text-white font-bold text-lg">Vue du chantier #{currentSlide + 1}</p>
                  <div className="flex gap-1 mt-3">
                    {[...Array(50)].map((_, i) => (
                      <div 
                        key={i} 
                        className={`h-1 rounded-full transition-all ${i === currentSlide ? 'w-8 bg-orange-500' : 'w-2 bg-white/30'}`}
                      />
                    ))}
                  </div>
                </div>

                {/* Navigation Arrows */}
                <button 
                  onClick={() => setCurrentSlide((prev) => (prev - 1 + 50) % 50)}
                  className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  ←
                </button>
                <button 
                  onClick={() => setCurrentSlide((prev) => (prev + 1) % 50)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  →
                </button>
              </div>

              {/* Thumbnails Strip */}
              <div className="mt-6 flex gap-3 overflow-x-auto pb-4 scrollbar-hide">
                {[...Array(50)].map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentSlide(i)}
                    className={`flex-shrink-0 w-20 h-14 rounded-lg overflow-hidden border-2 transition-all ${i === currentSlide ? 'border-orange-500 scale-110' : 'border-transparent opacity-50 hover:opacity-100'}`}
                  >
                    <img 
                      src={`/assets/p${i + 1}.jpg`} 
                      className="w-full h-full object-cover" 
                      alt={`Miniature ${i + 1}`} 
                    />
                  </button>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Info Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="mb-12">
            <h2 className="text-3xl font-black text-blue-900 uppercase text-center md:text-left">
              Projet de Construction d'un Hôtel de Ville
            </h2>
            <p className="text-blue-600 font-bold uppercase tracking-widest mt-2 text-center md:text-left">
              Commune d'Ouechtata-Jmila
            </p>
            <div className="h-1.5 w-24 bg-blue-600 mt-4 mb-6 mx-auto md:mx-0"></div>
            <p className="text-gray-600 max-w-3xl leading-relaxed text-center md:text-left mx-auto md:mx-0">
              Ce projet, conçu par les architectes [Mr walid zouaghi et Mr bassem ouechtati], ainsi que par les ingénieurs conseillers spécialisés — en structures et réseaux divers [Mr zouhir jabri], en fluides [Mr fathi ayari], et en électricité [Mr habib hannachi] — vise la construction d’un siège administratif moderne pour la commune d’Ouechtata-Jmila, afin d’améliorer la qualité des services publics
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-blue-50 p-8 rounded-[2rem] border-2 border-transparent hover:border-blue-600 transition-all shadow-sm group">
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">📋</div>
              <h3 className="font-bold text-xl text-blue-900 uppercase">Détails du Projet</h3>
              <p className="text-gray-500 text-sm mt-3">Plans architecturaux, fiches techniques et descriptifs des travaux.</p>
              <Link href="/about" className="inline-block mt-4 text-blue-600 font-bold hover:underline cursor-pointer">Voir plus →</Link>
            </div>

            <div className="bg-green-50 p-8 rounded-[2rem] border-2 border-transparent hover:border-green-600 transition-all shadow-sm group">
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">📈</div>
              <h3 className="font-bold text-xl text-green-900 uppercase">Progression</h3>
              <p className="text-gray-500 text-sm mt-3">Suivi de l'avancement du chantier et taux de réalisation actuel.</p>
              <Link href="/Progression-hv" className="inline-block mt-4 text-green-600 font-bold hover:underline cursor-pointer">Suivre l'état →</Link>
            </div>

            <div className="bg-yellow-50 p-8 rounded-[2rem] border-2 border-transparent hover:border-yellow-600 transition-all shadow-sm group">
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">💰</div>
              <h3 className="font-bold text-xl text-yellow-900 uppercase">Finances</h3>
              <p className="text-gray-500 text-sm mt-3">Gestion du budget, coûts des matériaux et investissements FICOL.</p>
              <Link href="/financial" className="inline-block mt-4 text-yellow-600 font-bold hover:underline cursor-pointer">Détails financiers →</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Other Projects Section */}
      <section className="py-16 bg-gray-50 border-t border-gray-100">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-black text-blue-900 uppercase mb-12 text-center">
            Autres Projets FICOL 1
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Link href="/roads-about">
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg shadow-lg p-8 hover:shadow-xl transition cursor-pointer h-full">
                <h3 className="text-2xl font-bold text-blue-600 mb-3">Réhabilitation des Voiries</h3>
                <p className="text-gray-700 mb-4">Réhabilitation de 16 pistes réparties sur le territoire communal (3 lots)</p>
                <p className="text-sm text-gray-600 mb-4">Réalisé par : ISB, SOGETRA</p>
                <button className="text-orange-500 font-bold hover:text-orange-600">Voir les détails →</button>
              </div>
            </Link>

            <Link href="/parc-about">
              <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg shadow-lg p-8 hover:shadow-xl transition cursor-pointer h-full">
                <h3 className="text-2xl font-bold text-green-600 mb-3">Parc Municipal</h3>
                <p className="text-gray-700 mb-4">Aménagement d'un parc public pour la commune</p>
                <p className="text-sm text-gray-600 mb-4">Réalisé par : Ste Taher Mansouri</p>
                <button className="text-orange-500 font-bold hover:text-orange-600">Voir les détails →</button>
              </div>
            </Link>

            <Link href="/materiel-proprete-about">
              <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 rounded-lg shadow-lg p-8 hover:shadow-xl transition cursor-pointer h-full">
                <h3 className="text-2xl font-bold text-yellow-600 mb-3">Matériel de Propreté</h3>
                <p className="text-gray-700 mb-4">Acquisition de camion à benne basculante et tracteur agricole</p>
                <p className="text-sm text-gray-600 mb-4">Achat public de matériel</p>
                <button className="text-orange-500 font-bold hover:text-orange-600">Voir les détails →</button>
              </div>
            </Link>

            <Link href="/applications-about">
              <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg shadow-lg p-8 hover:shadow-xl transition cursor-pointer h-full">
                <h3 className="text-2xl font-bold text-purple-600 mb-3">Applications Administratives</h3>
                <p className="text-gray-700 mb-4">Déploiement de 6 applications informatiques pour la gestion administrative</p>
                <p className="text-sm text-gray-600 mb-4">Protocole CPSCL-CNI</p>
                <button className="text-orange-500 font-bold hover:text-orange-600">Voir les détails →</button>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Partners and Stakeholders Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-blue-600 mb-12 text-center uppercase">
            Partenaires et Intervenants
          </h2>
          <div className="flex justify-center items-center gap-12 flex-wrap">
            <div className="flex flex-col items-center">
              <img src="/kfw-logo.jpg" alt="KfW" className="h-24 object-contain" />
              <p className="text-gray-600 text-sm mt-3 font-semibold uppercase">Financement</p>
            </div>
            <div className="flex flex-col items-center">
              <img src="/commune-logo.jpg" alt="Commune" className="h-40 object-contain" />
              <p className="text-gray-600 text-sm mt-3 font-semibold uppercase">Commune Ouechtata-Jmila</p>
            </div>
            <div className="flex flex-col items-center">
              <img src="/cpscl-logo.jpg" alt="CPSCL" className="h-24 object-contain" />
              <p className="text-gray-600 text-sm mt-3 font-semibold uppercase">CPSCL</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="text-xl font-bold mb-4 text-orange-500 uppercase">Projet</h3>
              <p className="text-gray-300">Programme FICOL 1 de la Commune de Ouechtata-Jmila</p>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-4 text-orange-500 uppercase">Financement</h3>
              <p className="text-gray-300">KfW & CPSCL</p>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-4 text-orange-500 uppercase">Contact</h3>
              <p className="text-gray-300">Commune d'Ouechtata-Jmila<br/>Route nationale N°7 9012</p>
            </div>
          </div>
          <div className="border-t border-gray-700 pt-8 text-center text-gray-400">
            <p>&copy; 2025 Projet de développement de commune ouechtata-jmila programme FICOL.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
