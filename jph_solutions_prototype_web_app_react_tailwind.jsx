import React from 'react'

// JPH Solutions - Single-file React prototype
// Tailwind CSS assumed. This component is a starting point for a small marketplace site

export default function JPHApp() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <header className="bg-yellow-500 text-white py-4 shadow-md">
        <div className="max-w-5xl mx-auto px-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold">JPH Solutions</h1>
          <nav className="space-x-4">
            <a className="font-medium" href="#cars">Voitures</a>
            <a className="font-medium" href="#lands">Terrains</a>
            <a className="font-medium" href="#sell">Vendre</a>
            <a className="font-medium" href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      <main className="max-w-5xl mx-auto p-6">
        <section className="mb-8">
          <div className="grid md:grid-cols-2 gap-6 items-center">
            <div>
              <h2 className="text-3xl font-extrabold mb-2">Achetez ou vendez voitures & terrains en Guinée</h2>
              <p className="text-gray-700">Catalogue simple, proche des utilisateurs guinéens : recherche, filtres localisés, contact direct via WhatsApp et formulaire de dépôt d'annonce.</p>

              <div className="mt-4 flex gap-3">
                <a href="#cars" className="px-4 py-2 bg-black text-white rounded-md">Voir les voitures</a>
                <a href="#sell" className="px-4 py-2 border border-black rounded-md">Déposer une annonce</a>
              </div>

              <ul className="mt-4 text-sm text-gray-600 space-y-1">
                <li>📍 Ciblé Guinée — affichage prix en GNF</li>
                <li>📲 Installation facile comme application (PWA)</li>
                <li>🔒 Option comptes pour vendeurs et gestion simple</li>
              </ul>
            </div>

            <div className="bg-white rounded-lg p-4 shadow-sm">
              <img src="/placeholder-car.jpg" alt="Voiture exemple" className="w-full h-48 object-cover rounded-md mb-3" />
              <div className="text-sm">
                <div className="font-semibold">Suzuki Alivio - Taxi GPH</div>
                <div>Prix comptant: 75 000 000 GNF</div>
                <div className="mt-2"><a href="#contact" className="text-yellow-600">Contacter le vendeur</a></div>
              </div>
            </div>
          </div>
        </section>

        <section id="cars" className="mb-8">
          <h3 className="text-2xl font-bold mb-3">Voitures disponibles</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {/* Example card - replicate dynamically later */}
            <div className="bg-white p-4 rounded shadow">
              <img src="/placeholder-car.jpg" alt="car" className="w-full h-36 object-cover rounded" />
              <h4 className="mt-2 font-semibold">Suzuki Alivio - GPH</h4>
              <div className="text-sm">75 000 000 GNF — <span className="text-green-600">En stock</span></div>
              <div className="mt-2 flex gap-2">
                <button className="px-3 py-1 border rounded">Voir</button>
                <button className="px-3 py-1 bg-yellow-500 text-white rounded">WhatsApp</button>
              </div>
            </div>
          </div>
        </section>

        <section id="lands" className="mb-8">
          <h3 className="text-2xl font-bold mb-3">Terrains</h3>
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="bg-white p-4 rounded shadow">
              <h4 className="font-semibold">Terrain - Conakry</h4>
              <div className="text-sm">Surface: 500 m² — Prix: 250 000 000 GNF</div>
              <div className="mt-2"><a href="#contact" className="text-yellow-600">Plus d'infos</a></div>
            </div>
          </div>
        </section>

        <section id="sell" className="mb-8 bg-white p-4 rounded shadow">
          <h3 className="text-2xl font-bold mb-3">Déposer une annonce</h3>
          <form className="space-y-3">
            <input className="w-full border p-2 rounded" placeholder="Titre (ex: Suzuki Alivio taxi)" />
            <textarea className="w-full border p-2 rounded" placeholder="Description" />
            <input className="w-full border p-2 rounded" placeholder="Prix en GNF" />
            <input className="w-full border p-2 rounded" placeholder="Téléphone (WhatsApp)" />
            <div className="flex gap-2">
              <button type="button" className="px-4 py-2 bg-yellow-500 text-white rounded">Déposer</button>
              <button type="button" className="px-4 py-2 border rounded">Annuler</button>
            </div>
          </form>
        </section>

        <section id="contact" className="mb-12">
          <h3 className="text-2xl font-bold mb-3">Contact</h3>
          <p>📞 626 04 06 09 — WhatsApp direct</p>
          <p>📧 contact@jphsolutions.gn (à configurer)</p>
        </section>
      </main>

      <footer className="bg-white border-t py-4 mt-8">
        <div className="max-w-5xl mx-auto px-4 text-sm text-gray-600">© JPH Solutions — Marketplace voitures & terrains en Guinée</div>
      </footer>
    </div>
  )
}

/* README rapide (à inclure dans le projet):

1) Stack recommandé : React + Tailwind CSS. Repo GitHub -> déployer sur Netlify ou Vercel (gratuit).
2) Pour stockage et users : Supabase (free) ou Firebase (Spark) pour authentification, DB et stockage images.
3) Pour transformer en application : configurer comme PWA (manifest + service worker) et utiliser PWABuilder pour publier sur Play Store.
4) Déploiement rapide : connecter le repo GitHub à Netlify/Vercel -> build automatique -> configurer custom domain.
*/
