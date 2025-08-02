@@ .. @@
import React from 'react';
+import { Link } from 'react-router-dom';

 const Services = () => {
   return (
   )
 }
-    <div>
-      <h1>Services</h1>
-      <p>This is the services page.</p>
+    <div className="space-y-12">
+      {/* Hero Section */}
+      <section className="bg-rose-100 py-16">
+        <div className="container mx-auto px-4 text-center">
+          <h1 className="text-4xl font-bold mb-4 text-gray-800">Nos Services</h1>
+          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
+            Découvrez notre gamme complète de services pour vous aider à planifier le mariage parfait en Tunisie et en France.
+          </p>
+        </div>
+      </section>
+
+      {/* Services Grid */}
+      <section className="container mx-auto px-4">
+        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
+          <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition duration-300">
+            <img 
+              src="https://images.pexels.com/photos/1128782/pexels-photo-1128782.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" 
+              alt="Planification complète" 
+              className="w-full h-48 object-cover"
+            />
+            <div className="p-6">
+              <h3 className="text-xl font-semibold mb-2">Planification complète</h3>
+              <p className="text-gray-600 mb-4">
+                Notre service de planification complète prend en charge tous les aspects de votre mariage, de la conception à la coordination le jour J.
+              </p>
+              <ul className="text-gray-600 mb-6 space-y-2">
+                <li className="flex items-center">
+                  <svg className="w-5 h-5 text-rose-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
+                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
+                  </svg>
+                  Consultation initiale approfondie
+                </li>
+                <li className="flex items-center">
+                  <svg className="w-5 h-5 text-rose-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
+                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
+                  </svg>
+                  Sélection et réservation des prestataires
+                </li>
+                <li className="flex items-center">
+                  <svg className="w-5 h-5 text-rose-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
+                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
+                  </svg>
+                  Gestion du budget et des paiements
+                </li>
+                <li className="flex items-center">
+                  <svg className="w-5 h-5 text-rose-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
+                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
+                  </svg>
+                  Coordination complète le jour du mariage
+                </li>
+              </ul>
+              <Link to="/register" className="block text-center px-4 py-2 bg-rose-600 text-white rounded-md font-semibold hover:bg-rose-700 transition duration-300">
+                En savoir plus
+              </Link>
+            </div>
+          </div>
+
+          <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition duration-300">
+            <img 
+              src="https://images.pexels.com/photos/1444442/pexels-photo-1444442.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" 
+              alt="Coordination jour J" 
+              className="w-full h-48 object-cover"
+            />
+            <div className="p-6">
+              <h3 className="text-xl font-semibold mb-2">Coordination jour J</h3>
+              <p className="text-gray-600 mb-4">
+                Profitez pleinement de votre journée spéciale pendant que nous nous occupons de tous les détails logistiques.
+              </p>
+              <ul className="text-gray-600 mb-6 space-y-2">
+                <li className="flex items-center">
+                  <svg className="w-5 h-5 text-rose-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
+                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
+                  </svg>
+                  Gestion du timing et du déroulement
+                </li>
+                <li className="flex items-center">
+                  <svg className="w-5 h-5 text-rose-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
+                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
+                  </svg>
+                  Coordination avec tous les prestataires
+                </li>
+                <li className="flex items-center">
+                  <svg className="w-5 h-5 text-rose-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
+                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
+                  </svg>
+                  Gestion des imprévus
+                </li>
+                <li className="flex items-center">
+                  <svg className="w-5 h-5 text-rose-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
+                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
+                  </svg>
+                  Assistance aux mariés et à la famille
+                </li>
+              </ul>
+              <Link to="/register" className="block text-center px-4 py-2 bg-rose-600 text-white rounded-md font-semibold hover:bg-rose-700 transition duration-300">
+                En savoir plus
+              </Link>
+            </div>
+          </div>
+
+          <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition duration-300">
+            <img 
+              src="https://images.pexels.com/photos/3585798/pexels-photo-3585798.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" 
+              alt="Décoration et design" 
+              className="w-full h-48 object-cover"
+            />
+            <div className="p-6">
+              <h3 className="text-xl font-semibold mb-2">Décoration et design</h3>
+              <p className="text-gray-600 mb-4">
+                Créez l'ambiance parfaite pour votre mariage avec nos services de décoration et de design sur mesure.
+              </p>
+              <ul className="text-gray-600 mb-6 space-y-2">
+                <li className="flex items-center">
+                  <svg className="w-5 h-5 text-rose-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
+                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
+                  </svg>
+                  Conception personnalisée du thème
+                </li>
+                <li className="flex items-center">
+                  <svg className="w-5 h-5 text-rose-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
+                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
+                  </svg>
+                  Arrangements floraux et centres de table
+                </li>
+                <li className="flex items-center">
+                  <svg className="w-5 h-5 text-rose-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
+                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
+                  </svg>
+                  Éclairage et ambiance
+                </li>
+                <li className="flex items-center">
+                  <svg className="w-5 h-5 text-rose-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
+                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
+                  </svg>
+                  Installation et démontage
+                </li>
+              </ul>
+              <Link to="/register" className="block text-center px-4 py-2 bg-rose-600 text-white rounded-md font-semibold hover:bg-rose-700 transition duration-300">
+                En savoir plus
+              </Link>
+            </div>
+          </div>
+
+          <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition duration-300">
+            <img 
+              src="https://images.pexels.com/photos/1114425/pexels-photo-1114425.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" 
+              alt="Lieux de réception" 
+              className="w-full h-48 object-cover"
+            />
+            <div className="p-6">
+              <h3 className="text-xl font-semibold mb-2">Lieux de réception</h3>
+              <p className="text-gray-600 mb-4">
+                Trouvez le lieu parfait pour votre cérémonie et votre réception en Tunisie ou en France.
+              </p>
+              <ul className="text-gray-600 mb-6 space-y-2">
+                <li className="flex items-center">
+                  <svg className="w-5 h-5 text-rose-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
+                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
+                  </svg>
+                  Sélection de lieux exclusifs
+                </li>
+                <li className="flex items-center">
+                  <svg className="w-5 h-5 text-rose-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
+                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
+                  </svg>
+                  Visites virtuelles disponibles
+                </li>
+                <li className="flex items-center">
+                  <svg className="w-5 h-5 text-rose-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
+                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
+                  </svg>
+                  Négociation des contrats
+                </li>
+                <li className="flex items-center">
+                  <svg className="w-5 h-5 text-rose-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
+                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
+                  </svg>
+                  Coordination avec les fournisseurs du lieu
+                </li>
+              </ul>
+              <Link to="/register" className="block text-center px-4 py-2 bg-rose-600 text-white rounded-md font-semibold hover:bg-rose-700 transition duration-300">
+                En savoir plus
+              </Link>
+            </div>
+          </div>
+
+          <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition duration-300">
+            <img 
+              src="https://images.pexels.com/photos/1405528/pexels-photo-1405528.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" 
+              alt="Traiteur et gastronomie" 
+              className="w-full h-48 object-cover"
+            />
+            <div className="p-6">
+              <h3 className="text-xl font-semibold mb-2">Traiteur et gastronomie</h3>
+              <p className="text-gray-600 mb-4">
+                Offrez à vos invités une expérience culinaire inoubliable avec nos services de traiteur de qualité.
+              </p>
+              <ul className="text-gray-600 mb-6 space-y-2">
+                <li className="flex items-center">
+                  <svg className="w-5 h-5 text-rose-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
+                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
+                  </svg>
+                  Menus personnalisés
+                </li>
+                <li className="flex items-center">
+                  <svg className="w-5 h-5 text-rose-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
+                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
+                  </svg>
+                  Dégustations préalables
+                </li>
+                <li className="flex items-center">
+                  <svg className="w-5 h-5 text-rose-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
+                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
+                  </svg>
+                  Options pour régimes spéciaux
+                </li>
+                <li className="flex items-center">
+                  <svg className="w-5 h-5 text-rose-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
+                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
+                  </svg>
+                  Service professionnel
+                </li>
+              </ul>
+              <Link to="/register" className="block text-center px-4 py-2 bg-rose-600 text-white rounded-md font-semibold hover:bg-rose-700 transition duration-300">
+                En savoir plus
+              </Link>
+            </div>
+          </div>
+
+          <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition duration-300">
+            <img 
+              src="https://images.pexels.com/photos/1157557/pexels-photo-1157557.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" 
+              alt="Photographie et vidéo" 
+              className="w-full h-48 object-cover"
+            />
+            <div className="p-6">
+              <h3 className="text-xl font-semibold mb-2">Photographie et vidéo</h3>
+              <p className="text-gray-600 mb-4">
+                Capturez chaque moment précieux de votre journée spéciale avec nos photographes et vidéastes professionnels.
+              </p>
+              <ul className="text-gray-600 mb-6 space-y-2">
+                <li className="flex items-center">
+                  <svg className="w-5 h-5 text-rose-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
+                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
+                  </svg>
+                  Portfolios vérifiés
+                </li>
+                <li className="flex items-center">
+                  <svg className="w-5 h-5 text-rose-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
+                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
+                  </svg>
+                  Différents styles disponibles
+                </li>
+                <li className="flex items-center">
+                  <svg className="w-5 h-5 text-rose-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
+                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
+                  </svg>
+                  Albums et montages personnalisés
+                </li>
+                <li className="flex items-center">
+                  <svg className="w-5 h-5 text-rose-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
+                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
+                  </svg>
+                  Livraison rapide des photos et vidéos
+                </li>
+              </ul>
+              <Link to="/register" className="block text-center px-4 py-2 bg-rose-600 text-white rounded-md font-semibold hover:bg-rose-700 transition duration-300">
+                En savoir plus
+              </Link>
+            </div>
+          </div>
+        </div>
+      </section>
+
+      {/* Packages Section */}
+      <section className="bg-gray-50 py-16">
+        <div className="container mx-auto px-4">
+          <div className="text-center mb-12">
+            <h2 className="text-3xl font-bold mb-4">Nos forfaits</h2>
+            <p className="text-gray-600 max-w-2xl mx-auto">Choisissez le forfait qui correspond le mieux à vos besoins et à votre budget.</p>
+          </div>
+
+          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
+            <div className="bg-white rounded-lg shadow-md p-8 hover:shadow-lg transition duration-300">
+              <h3 className="text-xl font-semibold mb-4 text-center">Forfait Essentiel</h3>
+              <div className="text-center mb-6">
+                <span className="text-4xl font-bold text-rose-600">1500€</span>
+                <span className="text-gray-500"> / forfait</span>
+              </div>
+              <ul className="space-y-3 mb-8">
+                <li className="flex items-start">
+                  <svg className="w-5 h-5 text-rose-500 mr-2 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
+                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
+                  </svg>
+                  <span>Consultation initiale</span>
+                </li>
+                <li className="flex items-start">
+                  <svg className="w-5 h-5 text-rose-500 mr-2 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
+                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
+                  </svg>
+                  <span>Accès à notre plateforme de planification</span>
+                </li>
+                <li className="flex items-start">
+                  <svg className="w-5 h-5 text-rose-500 mr-2 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
+                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
+                  </svg>
+                  <span>Recommandations de prestataires</span>
+                </li>
+                <li className="flex items-start">
+                  <svg className="w-5 h-5 text-rose-500 mr-2 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
+                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
+                  </svg>
+                  <span>Assistance par email</span>
+                </li>
+              </ul>
+              <Link to="/register" className="block text-center px-4 py-2 bg-rose-600 text-white rounded-md font-semibold hover:bg-rose-700 transition duration-300">
+                Choisir ce forfait
+              </Link>
+            </div>
+
+            <div className="bg-white rounded-lg shadow-md p-8 border-2 border-rose-500 hover:shadow-lg transition duration-300 transform scale-105">
+              <div className="absolute top-0 right-0 bg-rose-500 text-white px-4 py-1 rounded-bl-lg font-semibold">
+                Populaire
+              </div>
+              <h3 className="text-xl font-semibold mb-4 text-center">Forfait Premium</h3>
+              <div className="text-center mb-6">
+                <span className="text-4xl font-bold text-rose-600">3500€</span>
+                <span className="text-gray-500"> / forfait</span>
+              </div>
+              <ul className="space-y-3 mb-8">
+                <li className="flex items-start">
+                  <svg className="w-5 h-5 text-rose-500 mr-2 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
+                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
+                  </svg>
+                  <span>Tout ce qui est inclus dans le forfait Essentiel</span>
+                </li>
+                <li className="flex items-start">
+                  <svg className="w-5 h-5 text-rose-500 mr-2 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
+                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
+                  </svg>
+                  <span>Planification partielle</span>
+                </li>
+                <li className="flex items-start">
+                  <svg className="w-5 h-5 text-rose-500 mr-2 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
+                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
+                  </svg>
+                  <span>Coordination le jour J (10 heures)</span>
+                </li>
+                <li className="flex items-start">
+                  <svg className="w-5 h-5 text-rose-500 mr-2 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
+                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
+                  </svg>
+                  <span>Assistance téléphonique illimitée</span>
+                </li>
+                <li className="flex items-start">
+                  <svg className="w-5 h-5 text-rose-500 mr-2 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
+                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
+                  </svg>
+                  <span>Réductions exclusives chez nos partenaires</span>
+                </li>
+              </ul>
+              <Link to="/register" className="block text-center px-4 py-2 bg-rose-600 text-white rounded-md font-semibold hover:bg-rose-700 transition duration-300">
+                Choisir ce forfait
+              </Link>
+            </div>
+
+            <div className="bg-white rounded-lg shadow-md p-8 hover:shadow-lg transition duration-300">
+              <h3 className="text-xl font-semibold mb-4 text-center">Forfait Luxe</h3>
+              <div className="text-center mb-6">
+                <span className="text-4xl font-bold text-rose-600">7000€</span>
+                <span className="text-gray-500"> / forfait</span>
+              </div>
+              <ul className="space-y-3 mb-8">
+                <li className="flex items-start">
+                  <svg className="w-5 h-5 text-rose-500 mr-2 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
+                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
+                  </svg>
+                  <span>Tout ce qui est inclus dans le forfait Premium</span>
+                </li>
+                <li className="flex items-start">
+                  <svg className="w-5 h-5 text-rose-500 mr-2 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
+                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
+                  </svg>
+                  <span>Planification complète de A à Z</span>
+                </li>
+                <li className="flex items-start">
+                  <svg className="w-5 h-5 text-rose-500 mr-2 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
+                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
+                  </svg>
+                  <span>Coordination le jour J (équipe complète)</span>
+                </li>
+                <li className="flex items-start">
+                  <svg className="w-5 h-5 text-rose-500 mr-2 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
+                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
+                  </svg>
+                  <span>Conception et design personnalisés</span>
+                </li>
+                <li className="flex items-start">
+                  <svg className="w-5 h-5 text-rose-500 mr-2 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
+                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
+                  </svg>
+                  <span>Service de conciergerie pour les invités</span>
+                </li>
+              </ul>
+              <Link to="/register" className="block text-center px-4 py-2 bg-rose-600 text-white rounded-md font-semibold hover:bg-rose-700 transition duration-300">
+                Choisir ce forfait
+              </Link>
+            </div>
+          </div>
+        </div>
+      </section>
+
+      {/* FAQ Section */}
+      <section className="container mx-auto px-4">
+        <div className="text-center mb-12">
+          <h2 className="text-3xl font-bold mb-4">Questions fréquentes</h2>
+          <p className="text-gray-600 max-w-2xl mx-auto">Trouvez les réponses à vos questions sur nos services de planification de mariage.</p>
+        </div>
+
+        <div className="max-w-3xl mx-auto space-y-6">
+          <div className="bg-white p-6 rounded-lg shadow-md">
+            <h3 className="text-lg font-semibold mb-2">Comment fonctionne votre service de planification de mariage?</h3>
+            <p className="text-gray-600">Notre service de planification de mariage commence par une consultation pour comprendre votre vision. Ensuite, nous élaborons un plan personnalisé, sélectionnons les prestataires, gérons le budget et coordonnons tous les aspects de votre mariage jusqu'au jour J.</p>
+          </div>
+
+          <div className="bg-white p-6 rounded-lg shadow-md">
+            <h3 className="text-lg font-semibold mb-2">Proposez-vous des services pour les mariages franco-tunisiens?</h3>
+            <p className="text-gray-600">Oui, nous sommes spécialisés dans les mariages franco-tunisiens et pouvons vous aider à naviguer dans les différentes traditions, paperasses et logistiques nécessaires pour organiser un mariage entre les deux pays.</p>
+          </div>
+
+          <div className="bg-white p-6 rounded-lg shadow-md">
+            <h3 className="text-lg font-semibold mb-2">Comment choisissez-vous vos prestataires partenaires?</h3>
+            <p className="text-gray-600">Tous nos prestataires partenaires sont soigneusement sélectionnés et vérifiés. Nous évaluons leur professionnalisme, la qualité de leur travail, leur fiabilité et les avis de clients précédents avant de les ajouter à notre réseau.</p>
+          </div>
+
+          <div className="bg-white p-6 rounded-lg shadow-md">
+            <h3 className="text-lg font-semibold mb-2">Puis-je personnaliser les forfaits selon mes besoins?</h3>
+            <p className="text-gray-600">Absolument! Nos forfaits sont flexibles et peuvent être personnalisés selon vos besoins spécifiques et votre budget. Contactez-nous pour discuter de vos exigences particulières.</p>
+          </div>
+        </div>
+      </section>
+
+      {/* CTA Section */}
+      <section className="bg-rose-600 text-white py-16 mt-16">
+        <div className="container mx-auto px-4 text-center">
+          <h2 className="text-3xl font-bold mb-4">Prêt à créer le mariage de vos rêves?</h2>
+          <p className="text-xl mb-8 max-w-3xl mx-auto">Contactez-nous dès aujourd'hui pour discuter de vos besoins et découvrir comment nous pouvons vous aider.</p>
+          <Link to="/register" className="px-8 py-3 bg-white text-rose-600 rounded-md font-semibold hover:bg-gray-100 transition duration-300 inline-block">
+            Commencer maintenant
+          </Link>
+        </div>
+      </section>
     </div>
   );
 };
 
-export default Services;
+export default Services;