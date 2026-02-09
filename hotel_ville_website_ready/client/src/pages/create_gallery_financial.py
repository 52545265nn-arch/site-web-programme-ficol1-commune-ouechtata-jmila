projects_config = [
    {
        "name": "Infrastructure",
        "lower": "infrastructure",
        "prefix": "Infra",
        "budget": 4349210.77,
        "paid": 3726642.709,
        "advancement": 100
    },
    {
        "name": "Matériel de Propreté",
        "lower": "materiel-proprete",
        "prefix": "Materiel",
        "budget": 467147.39,
        "paid": 467147.39,
        "advancement": 100
    },
    {
        "name": "Applications Administratives",
        "lower": "applications",
        "prefix": "Applications",
        "budget": 37337.6,
        "paid": 0,
        "advancement": 0
    }
]

gallery_template = '''import {{ Link }} from "wouter";

export default function {ProjectName}Gallery() {{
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
              <Link href="/{ProjectLower}-about" className="text-gray-700 hover:text-blue-600 font-medium">Projet</Link>
              <a href="#" className="text-gray-700 hover:text-blue-600 font-medium">Progression</a>
              <Link href="/{ProjectLower}-financial" className="text-gray-700 hover:text-blue-600 font-medium">Finances</Link>
            </div>
          </div>
        </div>
      </nav>

      <section className="flex-1 py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-blue-600 mb-4">Progression des Travaux</h1>
          <p className="text-gray-600 mb-8">{ProjectName} - Commune de Ouechtata-Jmila</p>
          <div className="bg-white rounded-lg shadow p-8 text-center">
            <p className="text-gray-600 text-lg">Photos de progression à venir</p>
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
}}
'''

financial_template = '''import {{ Link }} from "wouter";

export default function {ProjectName}Financial() {{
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
              <Link href="/{ProjectLower}-about" className="text-gray-700 hover:text-blue-600 font-medium">Projet</Link>
              <Link href="/{ProjectLower}-gallery" className="text-gray-700 hover:text-blue-600 font-medium">Progression</Link>
              <a href="#" className="text-gray-700 hover:text-blue-600 font-medium">Finances</a>
            </div>
          </div>
        </div>
      </nav>

      <section className="flex-1 py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-blue-600 mb-8">Finances</h1>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-sm text-gray-500 mb-2">Budget Total</h3>
              <p className="text-3xl font-bold text-blue-600">{Budget} M TND</p>
            </div>
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-sm text-gray-500 mb-2">Paiements</h3>
              <p className="text-3xl font-bold text-green-600">{Paid} M TND</p>
            </div>
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-sm text-gray-500 mb-2">Avancement</h3>
              <p className="text-3xl font-bold text-orange-600">{Advancement}%</p>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-8 text-center">
            <p className="text-gray-600 text-lg">Détails financiers à venir</p>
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
}}
'''

for config in projects_config:
    # Gallery
    gallery = gallery_template.format(
        ProjectName=config["name"],
        ProjectLower=config["lower"]
    )
    with open(f"{config['prefix']}Gallery.tsx", "w") as f:
        f.write(gallery)
    
    # Financial
    financial = financial_template.format(
        ProjectName=config["name"],
        ProjectLower=config["lower"],
        Budget=f"{config['budget']/1000000:.2f}",
        Paid=f"{config['paid']/1000000:.2f}",
        Advancement=config["advancement"]
    )
    with open(f"{config['prefix']}Financial.tsx", "w") as f:
        f.write(financial)
    
    print(f"✓ {config['prefix']}Gallery.tsx et {config['prefix']}Financial.tsx créés")

print("\nToutes les pages créées avec succès!")
