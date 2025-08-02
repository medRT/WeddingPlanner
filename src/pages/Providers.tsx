import React from 'react';
import { useState } from 'react';
import { Link } from 'react-router-dom';

const Providers = () => {
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const providers = [
    {
      id: 1,
      name: "Palais Sidi Bou Said",
      category: "venue",
      location: "Tunisie",
      rating: 4.9,
      reviews: 124,
      image: "https://images.pexels.com/photos/1579253/pexels-photo-1579253.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      description: "Un lieu de réception magnifique avec vue sur la mer Méditerranée, parfait pour un mariage de rêve."
    },
    {
      id: 2,
      name: "Château de Versailles",
      category: "venue",
      location: "France",
      rating: 4.8,
      reviews: 98,
      image: "https://images.pexels.com/photos/1619860/pexels-photo-1619860.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      description: "Un cadre historique et élégant pour votre mariage, offrant une expérience royale à vous et vos invités."
    },
    {
      id: 3,
      name: "Délices de Carthage",
      category: "catering",
      location: "Tunisie",
      rating: 4.7,
      reviews: 87,
      image: "https://images.pexels.com/photos/5638732/pexels-photo-5638732.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      description: "Service de traiteur spécialisé dans la cuisine tunisienne traditionnelle avec une touche moderne."
    },
    {
      id: 4,
      name: "Gourmandises Parisiennes",
      category: "catering",
      location: "France",
      rating: 4.6,
      reviews: 76,
      image: "https://images.pexels.com/photos/1484516/pexels-photo-1484516.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      description: "Traiteur français proposant une cuisine raffinée et des pâtisseries exquises pour votre réception."
    },
    {
      id: 5,
      name: "Moments Éternels",
      category: "photography",
      location: "Tunisie",
      rating: 4.9,
      reviews: 112,
      image: "https://images.pexels.com/photos/1444442/pexels-photo-1444442.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      description: "Photographe talentueux capturant l'essence de votre journée spéciale avec un style naturel et authentique."
    },
    {
      id: 6,
      name: "Lumière de Paris",
      category: "photography",
      location: "France",
      rating: 4.8,
      reviews: 94,
      image: "https://images.pexels.com/photos/1157557/pexels-photo-1157557.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      description: "Studio de photographie et vidéo offrant un service complet pour immortaliser chaque moment de votre mariage."
    },
    {
      id: 7,
      name: "Fleurs de Jasmin",
      category: "decoration",
      location: "Tunisie",
      rating: 4.7,
      reviews: 83,
      image: "https://images.pexels.com/photos/931154/pexels-photo-931154.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      description: "Décoration florale exquise inspirée par la richesse des traditions tunisiennes et méditerranéennes."
    },
    {
      id: 8,
      name: "Élégance Florale",
      category: "decoration",
      location: "France",
      rating: 4.8,
      reviews: 91,
      image: "https://images.pexels.com/photos/1128782/pexels-photo-1128782.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      description: "Créations florales sur mesure pour transformer votre lieu de réception en un espace enchanteur."
    },
    {
      id: 9,
      name: "Mélodies Orientales",
      category: "entertainment",
      location: "Tunisie",
      rating: 4.6,
      reviews: 72,
      image: "https://images.pexels.com/photos/2444860/pexels-photo-2444860.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      description: "Groupe de musique traditionnelle tunisienne pour une ambiance authentique et festive."
    },
    {
      id: 10,
      name: "DJ Élysée",
      category: "entertainment",
      location: "France",
      rating: 4.9,
      reviews: 108,
      image: "https://images.pexels.com/photos/2034851/pexels-photo-2034851.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      description: "DJ professionnel avec une vaste collection musicale pour faire danser vos invités toute la nuit."
    }
  ];

  const filteredProviders = providers.filter(provider => {
    const matchesFilter = filter === 'all' || provider.category === filter;
    const matchesSearch = provider.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          provider.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          provider.location.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="bg-rose-100 py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold mb-4 text-gray-800">Nos Prestataires</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Découvrez notre réseau de prestataires de confiance en Tunisie et en France pour créer le mariage de vos rêves.
          </p>
        </div>
      </section>

      {/* Search and Filter Section */}
      <section className="container mx-auto px-4">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="relative flex-grow">
              <input
                type="text"
                placeholder="Rechercher un prestataire..."
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-rose-500"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <svg className="w-5 h-5 text-gray-400 absolute right-3 top-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <div className="flex flex-wrap gap-2">
              <button 
                onClick={() => setFilter('all')} 
                className={`px-4 py-2 rounded-md ${filter === 'all' ? 'bg-rose-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
              >
                Tous
              </button>
              <button 
                onClick={() => setFilter('venue')} 
                className={`px-4 py-2 rounded-md ${filter === 'venue' ? 'bg-rose-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
              >
                Lieux
              </button>
              <button 
                onClick={() => setFilter('catering')} 
                className={`px-4 py-2 rounded-md ${filter === 'catering' ? 'bg-rose-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
              >
                Traiteurs
              </button>
              <button 
                onClick={() => setFilter('photography')} 
                className={`px-4 py-2 rounded-md ${filter === 'photography' ? 'bg-rose-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
              >
                Photographes
              </button>
              <button 
                onClick={() => setFilter('decoration')} 
                className={`px-4 py-2 rounded-md ${filter === 'decoration' ? 'bg-rose-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
              >
                Décoration
              </button>
              <button 
                onClick={() => setFilter('entertainment')} 
                className={`px-4 py-2 rounded-md ${filter === 'entertainment' ? 'bg-rose-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
              >
                Animation
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Providers Grid */}
      <section className="container mx-auto px-4">
        {filteredProviders.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProviders.map(provider => (
              <div key={provider.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition duration-300">
                <img 
                  src={provider.image} 
                  alt={provider.name} 
                  className="w-full h-56 object-cover"
                />
                <div className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-semibold">{provider.name}</h3>
                    <span className="bg-rose-100 text-rose-800 text-xs px-2 py-1 rounded-full capitalize">
                      {provider.category === 'venue' && 'Lieu'}
                      {provider.category === 'catering' && 'Traiteur'}
                      {provider.category === 'photography' && 'Photographie'}
                      {provider.category === 'decoration' && 'Décoration'}
                      {provider.category === 'entertainment' && 'Animation'}
                    </span>
                  </div>
                  <div className="flex items-center mb-2">
                    <span className="text-yellow-500 mr-1">
                      <svg className="w-5 h-5 inline" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    </span>
                    <span className="font-semibold">{provider.rating}</span>
                    <span className="text-gray-500 ml-1">({provider.reviews} avis)</span>
                    <span className="ml-4 text-gray-500">{provider.location}</span>
                  </div>
                  <p className="text-gray-600 mb-4">{provider.description}</p>
                  <Link to="/register" className="block text-center px-4 py-2 bg-rose-600 text-white rounded-md font-semibold hover:bg-rose-700 transition duration-300">
                    Voir les détails
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <svg className="w-16 h-16 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <h3 className="text-xl font-semibold mb-2">Aucun prestataire trouvé</h3>
            <p className="text-gray-600">Essayez de modifier vos critères de recherche ou de filtrage.</p>
          </div>
        )}
      </section>

      {/* Become a Provider Section */}
      <section className="bg-gray-50 py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-4">Vous êtes un prestataire?</h2>
            <p className="text-gray-600 mb-8">
              Rejoignez notre réseau de prestataires de confiance et développez votre activité en touchant des milliers de couples à la recherche de services de mariage de qualité.
            </p>
            <Link to="/register" className="px-8 py-3 bg-rose-600 text-white rounded-md font-semibold hover:bg-rose-700 transition duration-300 inline-block">
              Devenir partenaire
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Ce que disent nos partenaires</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">Découvrez pourquoi les prestataires choisissent de collaborer avec nous.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex items-center mb-4">
              <img src="https://images.pexels.com/photos/5384445/pexels-photo-5384445.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" alt="Provider" className="w-12 h-12 rounded-full object-cover mr-4" />
              <div>
                <h4 className="font-semibold">Sophia Belhadj</h4>
                <p className="text-gray-500 text-sm">Fleurs de Jasmin, Tunisie</p>
              </div>
            </div>
            <p className="text-gray-600">"Depuis que nous avons rejoint Mariage Parfait, notre activité a augmenté de 40%. La plateforme nous a permis de toucher des clients internationaux que nous n'aurions jamais pu atteindre autrement."</p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex items-center mb-4">
              <img src="https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" alt="Provider" className="w-12 h-12 rounded-full object-cover mr-4" />
              <div>
                <h4 className="font-semibold">Pierre Dubois</h4>
                <p className="text-gray-500 text-sm">Château de Versailles, France</p>
              </div>
            </div>
            <p className="text-gray-600">"La qualité des clients que nous recevons via Mariage Parfait est exceptionnelle. Le processus est fluide et l'équipe est toujours disponible pour nous aider. Une collaboration précieuse."</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Providers;