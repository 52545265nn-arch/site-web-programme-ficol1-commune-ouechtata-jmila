import { Link } from "wouter";

export default function AboutFICOL() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <header className="bg-blue-600 text-white py-4 border-b-4 border-orange-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center h-16 order-2 md:order-1">
              <img src="/kfw-logo.jpg" alt="KfW" className="h-12 md:h-14 object-contain" />
            </div>
            <div className="flex flex-col items-center order-1 md:order-2">
              <img src="/tunisia-flag.svg" alt="Drapeau Tunisien" className="h-8 mb-2" />
              <h1 className="text-xl md:text-2xl font-bold text-center uppercase">La République Tunisienne</h1>
            </div>
            <div className="flex items-center h-16 md:h-20 order-3">
              <img src="/commune-logo.jpg" alt="Commune" className="h-14 md:h-20 object-contain" />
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
              <a href="#" className="text-gray-700 hover:text-blue-600 font-medium">À Propos</a>
            </div>
          </div>
        </div>
      </nav>

      <section className="flex-1 py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Introduction */}
          <div className="mb-16">
            <h1 className="text-4xl font-bold text-blue-600 mb-6">Programme FICOL 1</h1>
            <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
              <h2 className="text-2xl font-bold text-blue-600 mb-4">Contexte et Financement</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                Tous ces projets s'inscrivent dans le cadre du programme <strong>FICOL</strong> (Fonds d'Investissement des Collectivités Locales), 
                financé par un <strong>Prêt de la Coopération Allemande</strong> à travers la Banque <strong>KfW</strong> 
                (BMZ N° 2015 65 167 ; KfW 33810) à la République Tunisienne, rétrocédé à la commune sous forme d'une 
                <strong>subvention affectée</strong> par l'intermédiaire de la <strong>Caisse des Prêts et de Soutien des Collectivités Locales (CPSCL)</strong>.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Ces projets représentent un engagement majeur envers le <strong>développement infrastructurel et administratif</strong> 
                de la Commune de Ouechtata-Jmila.
              </p>
            </div>
          </div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 gap-8">
            {/* Hôtel de Ville */}
            <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition">
              <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white p-6">
                <h2 className="text-3xl font-bold">Hôtel de Ville</h2>
              </div>
              <div className="p-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-xl font-bold text-blue-600 mb-4">Description</h3>
                    <p className="text-gray-700 mb-4">
                      Bâtiment civil pour l'administration communale, représentant le siège de la mairie et centre administratif de la commune.
                    </p>
                    <h3 className="text-xl font-bold text-blue-600 mb-4">Réalisation</h3>
                    <p className="text-gray-700 mb-2"><strong>Entreprise :</strong> SOGETRA</p>
                    <p className="text-gray-700 mb-4"><strong>Budget :</strong> 1,329.53 M TND</p>
                    
                    <h3 className="text-xl font-bold text-blue-600 mb-4">Intervenants</h3>
                    <ul className="text-gray-700 space-y-2">
                      <li><strong>Architectes :</strong> Bassem Ouechtati, Walid Zouaghi</li>
                      <li><strong>Ingénieur Conseil :</strong> Zouhir Jabri</li>
                      <li><strong>Coordinateurs :</strong> Slim Haddad, Mohamed Kachroudi, Makrem Belgeid</li>
                    </ul>
                  </div>
                  <div>
                    <Link href="/about">
                      <button className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 font-bold mb-4">
                        Voir les détails complets
                      </button>
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* Réhabilitation des Voiries */}
            <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition">
              <div className="bg-gradient-to-r from-blue-500 to-blue-700 text-white p-6">
                <h2 className="text-3xl font-bold">Réhabilitation des Voiries</h2>
              </div>
              <div className="p-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-xl font-bold text-blue-600 mb-4">Description</h3>
                    <p className="text-gray-700 mb-4">
                      Réhabilitation et amélioration de 17 pistes rurales réparties sur l'ensemble du territoire communal, 
                      divisées en trois lots pour une meilleure gestion et exécution.
                    </p>
                    <h3 className="text-xl font-bold text-blue-600 mb-4">Structure</h3>
                    <ul className="text-gray-700 space-y-2 mb-4">
                      <li><strong>Lot 1 :</strong> 10 pistes - 3,089 ml</li>
                      <li><strong>Lot 2 :</strong> 3 pistes - 2,989 ml</li>
                      <li><strong>Lot 3 :</strong> 3 pistes - 2,704 ml</li>
                      <li><strong>Total :</strong> 16 pistes - 8,782 ml</li>
                    </ul>
                    
                    <h3 className="text-xl font-bold text-blue-600 mb-4">Réalisation</h3>
                    <p className="text-gray-700 mb-2"><strong>Entreprises :</strong> ISB (Lots 1 & 3), SOGETRA (Lot 2)</p>
                    <p className="text-gray-700 mb-2"><strong>Étude et Contrôle :</strong> BEces</p>
                    <p className="text-gray-700 mb-4"><strong>Budget :</strong> 4,328.75 M TND</p>
                  </div>
                  <div>
                    <Link href="/roads-about">
                      <button className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 font-bold mb-4">
                        Voir les détails complets
                      </button>
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* Parc Municipal */}
            <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition">
              <div className="bg-gradient-to-r from-green-600 to-green-800 text-white p-6">
                <h2 className="text-3xl font-bold">Parc Municipal</h2>
              </div>
              <div className="p-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-xl font-bold text-green-600 mb-4">Description</h3>
                    <p className="text-gray-700 mb-4">
                      Aménagement d'un parc public pour la commune, offrant un espace de détente et de loisirs aux habitants.
                    </p>
                    <h3 className="text-xl font-bold text-green-600 mb-4">Réalisation</h3>
                    <p className="text-gray-700 mb-2"><strong>Entreprise :</strong> Ste Taher Mansouri</p>
                    <p className="text-gray-700 mb-4"><strong>Budget :</strong> 609.03 M TND</p>
                    
                    <h3 className="text-xl font-bold text-green-600 mb-4">Intervenants</h3>
                    <ul className="text-gray-700 space-y-2">
                      <li><strong>Architectes :</strong> Bassem Ouechtati, Walid Zouaghi</li>
                      <li><strong>Ingénieur Conseil :</strong> Zouhir Jabri</li>
                      <li><strong>Bureaux de Contrôle :</strong> Assistas</li>
                    </ul>
                  </div>
                  <div>
                    <Link href="/parc-about">
                      <button className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 font-bold mb-4">
                        Voir les détails complets
                      </button>
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* Matériel de Propreté */}
            <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition">
              <div className="bg-gradient-to-r from-yellow-600 to-yellow-800 text-white p-6">
                <h2 className="text-3xl font-bold">Matériel de Propreté</h2>
              </div>
              <div className="p-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-xl font-bold text-yellow-600 mb-4">Description</h3>
                    <p className="text-gray-700 mb-4">
                      Acquisition de matériel de propreté et de collecte des déchets pour améliorer les services d'hygiène et de salubrité publique.
                    </p>
                    <h3 className="text-xl font-bold text-yellow-600 mb-4">Équipements</h3>
                    <ul className="text-gray-700 space-y-2 mb-4">
                      <li>• Camion à benne basculante 3.5 tonne</li>
                      <li>• Tracteur agricole</li>
                    </ul>
                    
                    <h3 className="text-xl font-bold text-yellow-600 mb-4">Type</h3>
                    <p className="text-gray-700 mb-4"><strong>Achat public de matériel</strong></p>
                    <p className="text-gray-700 mb-4"><strong>Budget :</strong> 467.15 M TND</p>
                  </div>
                  <div>
                    <Link href="/materiel-proprete-about">
                      <button className="w-full bg-yellow-600 text-white py-3 rounded-lg hover:bg-yellow-700 font-bold mb-4">
                        Voir les détails complets
                      </button>
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* Applications Administratives */}
            <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition">
              <div className="bg-gradient-to-r from-purple-600 to-purple-800 text-white p-6">
                <h2 className="text-3xl font-bold">Applications Administratives</h2>
              </div>
              <div className="p-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-xl font-bold text-purple-600 mb-4">Description</h3>
                    <p className="text-gray-700 mb-4">
                      Déploiement de 6 applications informatiques pour la gestion administrative, dans le cadre des mesures d'accompagnement 
                      des communes nouvellement créées.
                    </p>
                    <h3 className="text-xl font-bold text-purple-600 mb-4">Applications</h3>
                    <ul className="text-gray-700 space-y-2 mb-4">
                      <li><strong>GRB :</strong> Gestion des Ressources Budgétaires</li>
                      <li><strong>MAKATIB :</strong> Gestion de Courrier</li>
                      <li><strong>MAKZOUN :</strong> Gestion de Stocke</li>
                      <li><strong>MANKOULET :</strong> Gestion des Biens Mobiliers</li>
                      <li><strong>GESPARC :</strong> Gestion de Parc Roulant</li>
                      <li><strong>Centre de Service :</strong> Services centralisés</li>
                    </ul>
                    
                    <h3 className="text-xl font-bold text-purple-600 mb-4">Intervenants</h3>
                    <ul className="text-gray-700 space-y-2 mb-4">
                      <li><strong>CPSCL</strong> - Caisse des Prêts et Soutien des Collectivités Locales</li>
                      <li><strong>CNI</strong> - Centre National d'Informatique</li>
                    </ul>
                    
                    <h3 className="text-xl font-bold text-purple-600 mb-4">Partenaire</h3>
                    <p className="text-gray-700 mb-4"><strong>Protocole CPSCL-CNI</strong></p>
                    <p className="text-gray-700 mb-4"><strong>Budget :</strong> 37.34 M TND</p>
                  </div>
                  <div>
                    <Link href="/applications-about">
                      <button className="w-full bg-purple-600 text-white py-3 rounded-lg hover:bg-purple-700 font-bold mb-4">
                        Voir les détails complets
                      </button>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Summary */}
          <div className="mt-16 bg-blue-50 rounded-lg shadow-lg p-8">
            <h2 className="text-2xl font-bold text-blue-600 mb-6">Résumé du Programme</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <p className="text-gray-600 mb-2">Nombre de Projets</p>
                <p className="text-4xl font-bold text-blue-600">5</p>
              </div>
              <div className="text-center">
                <p className="text-gray-600 mb-2">Budget Total</p>
                <p className="text-4xl font-bold text-blue-600">6.85 Md TND</p>
              </div>
              <div className="text-center">
                <p className="text-gray-600 mb-2">Financement</p>
                <p className="text-lg font-bold text-blue-600">KfW & CPSCL</p>
              </div>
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
