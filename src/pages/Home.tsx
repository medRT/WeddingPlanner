import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="relative">
        <div className="bg-rose-600 absolute inset-0 opacity-20 z-0 h-[500px]"></div>
        <div 
          className="h-[500px] bg-cover bg-center relative z-10" 
          style={{ 
            backgroundImage: "url('https://images.pexels.com/photos/1024993/pexels-photo-1024993.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1')",
            backgroundBlendMode: "overlay"
          }}
        >
          <div className="absolute inset-0 bg-black opacity-40"></div>
          <div className="container mx-auto px-4 h-full flex items-center relative z-20">
            <div className="max-w-2xl text-white">
              <h1 className="text-4xl md:text-5xl font-bold mb-4">Créez le mariage de vos rêves</h1>
              <p className="text-xl mb-8">Planifiez votre mariage parfait en Tunisie et en France avec notre plateforme complète de services et de prestataires.</p>
              <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
                <Link to="/register" className="px-6 py-3 bg-rose-600 text-white rounded-md font-semibold hover:bg-rose-700 transition duration-300 text-center">
                  Commencer maintenant
                </Link>
                <Link to="/services" className="px-6 py-3 bg-white text-rose-600 rounded-md font-semibold hover:bg-gray-100 transition duration-300 text-center">
                  Découvrir nos services
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Pourquoi choisir Mariage Parfait?</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">Notre plateforme vous offre tous les outils nécessaires pour planifier votre mariage sans stress, que ce soit en Tunisie ou en France.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition duration-300">
            <div className="text-rose-600 mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold mb-2">Planification complète</h3>
            <p className="text-gray-600">Gérez tous les aspects de votre mariage en un seul endroit, de la liste des invités au budget.</p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition duration-300">
            <div className="text-rose-600 mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold mb-2">Prestataires vérifiés</h3>
            <p className="text-gray-600">Accédez à notre réseau de prestataires de confiance en Tunisie et en France pour tous vos besoins.</p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition duration-300">
            <div className="text-rose-600 mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold mb-2">Gestion de budget</h3>
            <p className="text-gray-600">Suivez vos dépenses et restez dans votre budget avec nos outils de gestion financière intuitifs.</p>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="bg-gray-50 py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Comment ça marche</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Planifier votre mariage n'a jamais été aussi simple avec notre processus en trois étapes.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-rose-100 text-rose-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">1</div>
              <h3 className="text-xl font-semibold mb-2">Créez votre compte</h3>
              <p className="text-gray-600">Inscrivez-vous gratuitement et commencez à planifier votre mariage en quelques minutes.</p>
            </div>

            <div className="text-center">
              <div className="bg-rose-100 text-rose-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">2</div>
              <h3 className="text-xl font-semibold mb-2">Explorez les services</h3>
              <p className="text-gray-600">Parcourez notre sélection de prestataires et de services pour trouver ceux qui correspondent à vos besoins.</p>
            </div>

            <div className="text-center">
              <div className="bg-rose-100 text-rose-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">3</div>
              <h3 className="text-xl font-semibold mb-2">Planifiez et réservez</h3>
              <p className="text-gray-600">Utilisez nos outils pour organiser votre mariage et réserver les prestataires directement sur la plateforme.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Ce que disent nos clients</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">Découvrez les témoignages de couples qui ont utilisé notre plateforme pour planifier leur mariage parfait.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex items-center mb-4">
              <img src="https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" alt="Client" className="w-12 h-12 rounded-full object-cover mr-4" />
              <div>
                <h4 className="font-semibold">Sophie et Ahmed</h4>
                <p className="text-gray-500 text-sm">Mariage Franco-Tunisien</p>
              </div>
            </div>
            <p className="text-gray-600">"Mariage Parfait nous a aidés à organiser notre mariage entre la France et la Tunisie sans stress. Tous les prestataires étaient professionnels et le résultat était au-delà de nos attentes!"</p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex items-center mb-4">
              <img src="https://images.pexels.com/photos/3916455/pexels-photo-3916455.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" alt="Client" className="w-12 h-12 rounded-full object-cover mr-4" />
              <div>
                <h4 className="font-semibold">Leila et Thomas</h4>
                <p className="text-gray-500 text-sm">Mariage à Djerba</p>
              </div>
            </div>
            <p className="text-gray-600">"Organiser un mariage à distance semblait impossible, mais grâce à cette plateforme, nous avons pu planifier notre cérémonie de rêve à Djerba tout en restant en France."</p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex items-center mb-4">
              <img src="https://images.pexels.com/photos/5384445/pexels-photo-5384445.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" alt="Client" className="w-12 h-12 rounded-full object-cover mr-4" />
              <div>
                <h4 className="font-semibold">Nadia et Julien</h4>
                <p className="text-gray-500 text-sm">Mariage à Paris</p>
              </div>
            </div>
            <p className="text-gray-600">"Les outils de gestion de budget et la liste des tâches nous ont permis de rester organisés tout au long du processus. Notre mariage à Paris était exactement comme nous l'avions imaginé!"</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-rose-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Prêt à commencer votre voyage vers le mariage parfait?</h2>
          <p className="text-xl mb-8 max-w-3xl mx-auto">Rejoignez des milliers de couples qui ont fait confiance à notre plateforme pour créer des souvenirs inoubliables.</p>
          <Link to="/register" className="px-8 py-3 bg-white text-rose-600 rounded-md font-semibold hover:bg-gray-100 transition duration-300 inline-block">
            Créer un compte gratuit
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;