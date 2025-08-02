@@ .. @@
import React from 'react';
+import { useState } from 'react';

 const Dashboard = () => {
+  const [activeTab, setActiveTab] = useState('overview');
+
+  // Mock data for the dashboard
+  const upcomingTasks = [
+    { id: 1, title: "Confirmer le menu avec le traiteur", dueDate: "15 juin 2023", priority: "high" },
+    { id: 2, title: "Envoyer les invitations", dueDate: "20 juin 2023", priority: "medium" },
+    { id: 3, title: "Réserver le photographe", dueDate: "25 juin 2023", priority: "high" },
+    { id: 4, title: "Essayage final de la robe", dueDate: "1 juillet 2023", priority: "medium" },
+    { id: 5, title: "Confirmer la liste des invités", dueDate: "5 juillet 2023", priority: "low" }
+  ];
+
+  const budget = {
+    total: 25000,
+    spent: 15750,
+    remaining: 9250,
+    categories: [
+      { name: "Lieu", allocated: 10000, spent: 8000 },
+      { name: "Traiteur", allocated: 5000, spent: 3500 },
+      { name: "Décoration", allocated: 3000, spent: 1500 },
+      { name: "Photographie", allocated: 2000, spent: 1000 },
+      { name: "Tenues", allocated: 3000, spent: 1500 },
+      { name: "Divers", allocated: 2000, spent: 250 }
+    ]
+  };
+
+  const guestList = [
+    { id: 1, name: "Sophie et Thomas Martin", status: "confirmed", side: "bride", count: 2 },
+    { id: 2, name: "Famille Benali", status: "pending", side: "groom", count: 4 },
+    { id: 3, name: "Julie Dupont", status: "confirmed", side: "bride", count: 1 },
+    { id: 4, name: "Ahmed et Leila", status: "declined", side: "groom", count: 2 },
+    { id: 5, name: "Famille Dubois", status: "confirmed", side: "bride", count: 5 }
+  ];
+
+  const providers = [
+    { id: 1, name: "Palais Sidi Bou Said", category: "Lieu", status: "confirmed", contact: "contact@palais-sbs.com" },
+    { id: 2, name: "Délices de Carthage", category: "Traiteur", status: "confirmed", contact: "+216 XX XXX XXX" },
+    { id: 3, name: "Moments Éternels", category: "Photographie", status: "pending", contact: "info@moments-eternels.com" },
+    { id: 4, name: "Fleurs de Jasmin", category: "Décoration", status: "confirmed", contact: "+216 XX XXX XXX" }
+  ];
+
   return (
-    <div>
-      <h1>Dashboard</h1>
-      <p>This is the dashboard page.</p>
+    <div className="container mx-auto px-4 py-8">
+      <h1 className="text-3xl font-bold mb-8 text-gray-800">Tableau de bord</h1>
+      
+      {/* Dashboard Tabs */}
+      <div className="mb-8 border-b border-gray-200">
+        <nav className="-mb-px flex space-x-8">
+          <button
+            onClick={() => setActiveTab('overview')}
+            className={`${
+              activeTab === 'overview'
+                ? 'border-rose-500 text-rose-600'
+                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
+            } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}
+          >
+            Aperçu
+          </button>
+          <button
+            onClick={() => setActiveTab('tasks')}
+            className={`${
+              activeTab === 'tasks'
+                ? 'border-rose-500 text-rose-600'
+                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
+            } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}
+          >
+            Tâches
+          </button>
+          <button
+            onClick={() => setActiveTab('budget')}
+            className={`${
+              activeTab === 'budget'
+                ? 'border-rose-500 text-rose-600'
+                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
+            } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}
+          >
+            Budget
+          </button>
+          <button
+            onClick={() => setActiveTab('guests')}
+            className={`${
+              activeTab === 'guests'
+                ? 'border-rose-500 text-rose-600'
+                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
+            } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}
+          >
+            Invités
+          </button>
+          <button
+            onClick={() => setActiveTab('providers')}
+            className={`${
+              activeTab === 'providers'
+                ? 'border-rose-500 text-rose-600'
+                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
+            } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}
+          >
+            Prestataires
+          </button>
+        </nav>
+      </div>
+      
+      {/* Overview Tab */}
+      {activeTab === 'overview' && (
+        <div>
+          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
+            <div className="bg-white p-6 rounded-lg shadow-md">
+              <h3 className="text-lg font-semibold mb-2 text-gray-700">Jours restants</h3>
+              <p className="text-3xl font-bold text-rose-600">120</p>
+              <p className="text-gray-500">jusqu'au grand jour</p>
+            </div>
+            
+            <div className="bg-white p-6 rounded-lg shadow-md">
+              <h3 className="text-lg font-semibold mb-2 text-gray-700">Tâches</h3>
+              <p className="text-3xl font-bold text-rose-600">15/30</p>
+              <p className="text-gray-500">tâches complétées</p>
+            </div>
+            
+            <div className="bg-white p-6 rounded-lg shadow-md">
+              <h3 className="text-lg font-semibold mb-2 text-gray-700">Budget</h3>
+              <p className="text-3xl font-bold text-rose-600">{Math.round((budget.spent / budget.total) * 100)}%</p>
+              <p className="text-gray-500">du budget utilisé</p>
+            </div>
+            
+            <div className="bg-white p-6 rounded-lg shadow-md">
+              <h3 className="text-lg font-semibold mb-2 text-gray-700">Invités</h3>
+              <p className="text-3xl font-bold text-rose-600">14/50</p>
+              <p className="text-gray-500">confirmations reçues</p>
+            </div>
+          </div>
+          
+          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
+            <div className="bg-white p-6 rounded-lg shadow-md">
+              <h3 className="text-lg font-semibold mb-4 text-gray-700">Tâches à venir</h3>
+              <ul className="divide-y divide-gray-200">
+                {upcomingTasks.slice(0, 3).map(task => (
+                  <li key={task.id} className="py-4 flex items-start">
+                    <span className={`inline-flex items-center justify-center h-6 w-6 rounded-full ${
+                      task.priority === 'high' ? 'bg-red-100 text-red-600' : 
+                      task.priority === 'medium' ? 'bg-yellow-100 text-yellow-600' : 
+                      'bg-green-100 text-green-600'
+                    } mr-3 mt-1`}>
+                      <span className="text-xs font-medium">!</span>
+                    </span>
+                    <div>
+                      <p className="font-medium text-gray-900">{task.title}</p>
+                      <p className="text-sm text-gray-500">Échéance: {task.dueDate}</p>
+                    </div>
+                  </li>
+                ))}
+              </ul>
+              <button 
+                onClick={() => setActiveTab('tasks')}
+                className="mt-4 text-sm font-medium text-rose-600 hover:text-rose-500"
+              >
+                Voir toutes les tâches →
+              </button>
+            </div>
+            
+            <div className="bg-white p-6 rounded-lg shadow-md">
+              <h3 className="text-lg font-semibold mb-4 text-gray-700">Aperçu du budget</h3>
+              <div className="mb-4">
+                <div className="flex justify-between mb-1">
+                  <span className="text-sm font-medium text-gray-700">Budget total utilisé</span>
+                  <span className="text-sm font-medium text-gray-700">{Math.round((budget.spent / budget.total) * 100)}%</span>
+                </div>
+                <div className="w-full bg-gray-200 rounded-full h-2.5">
+                  <div className="bg-rose-600 h-2.5 rounded-full" style={{ width: `${(budget.spent / budget.total) * 100}%` }}></div>
+                </div>
+              </div>
+              <div className="grid grid-cols-2 gap-4">
+                <div>
+                  <p className="text-sm text-gray-500">Budget total</p>
+                  <p className="text-lg font-semibold">{budget.total.toLocaleString()}€</p>
+                </div>
+                <div>
+                  <p className="text-sm text-gray-500">Dépensé</p>
+                  <p className="text-lg font-semibold">{budget.spent.toLocaleString()}€</p>
+                </div>
+                <div>
+                  <p className="text-sm text-gray-500">Restant</p>
+                  <p className="text-lg font-semibold">{budget.remaining.toLocaleString()}€</p>
+                </div>
+              </div>
+              <button 
+                onClick={() => setActiveTab('budget')}
+                className="mt-4 text-sm font-medium text-rose-600 hover:text-rose-500"
+              >
+                Voir le budget détaillé →
+              </button>
+            </div>
+          </div>
+        </div>
+      )}
+      
+      {/* Tasks Tab */}
+      {activeTab === 'tasks' && (
+        <div>
+          <div className="flex justify-between items-center mb-6">
+            <h2 className="text-xl font-semibold text-gray-800">Liste des tâches</h2>
+            <button className="px-4 py-2 bg-rose-600 text-white rounded-md hover:bg-rose-700 transition duration-300">
+              Ajouter une tâche
+            </button>
+          </div>
+          
+          <div className="bg-white rounded-lg shadow-md overflow-hidden">
+            <table className="min-w-full divide-y divide-gray-200">
+              <thead className="bg-gray-50">
+                <tr>
+                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
+                    Tâche
+                  </th>
+                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
+                    Échéance
+                  </th>
+                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
+                    Priorité
+                  </th>
+                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
+                    Statut
+                  </th>
+                  <th scope="col" className="relative px-6 py-3">
+                    <span className="sr-only">Actions</span>
+                  </th>
+                </tr>
+              </thead>
+              <tbody className="bg-white divide-y divide-gray-200">
+                {upcomingTasks.map((task) => (
+                  <tr key={task.id}>
+                    <td className="px-6 py-4 whitespace-nowrap">
+                      <div className="text-sm font-medium text-gray-900">{task.title}</div>
+                    </td>
+                    <td className="px-6 py-4 whitespace-nowrap">
+                      <div className="text-sm text-gray-500">{task.dueDate}</div>
+                    </td>
+                    <td className="px-6 py-4 whitespace-nowrap">
+                      <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
+                        task.priority === 'high' ? 'bg-red-100 text-red-800' : 
+                        task.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' : 
+                        'bg-green-100 text-green-800'
+                      }`}>
+                        {task.priority === 'high' ? 'Haute' : task.priority === 'medium' ? 'Moyenne' : 'Basse'}
+                      </span>
+                    </td>
+                    <td className="px-6 py-4 whitespace-nowrap">
+                      <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-gray-100 text-gray-800">
+                        À faire
+                      </span>
+                    </td>
+                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
+                      <button className="text-rose-600 hover:text-rose-900 mr-4">Modifier</button>
+                      <button className="text-gray-600 hover:text-gray-900">Terminer</button>
+                    </td>
+                  </tr>
+                ))}
+              </tbody>
+            </table>
+          </div>
+        </div>
+      )}
+      
+      {/* Budget Tab */}
+      {activeTab === 'budget' && (
+        <div>
+          <div className="flex justify-between items-center mb-6">
+            <h2 className="text-xl font-semibold text-gray-800">Gestion du budget</h2>
+            <button className="px-4 py-2 bg-rose-600 text-white rounded-md hover:bg-rose-700 transition duration-300">
+              Ajouter une dépense
+            </button>
+          </div>
+          
+          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
+            <div className="bg-white p-6 rounded-lg shadow-md">
+              <h3 className="text-lg font-semibold mb-2 text-gray-700">Budget total</h3>
+              <p className="text-3xl font-bold text-gray-900">{budget.total.toLocaleString()}€</p>
+            </div>
+            
+            <div className="bg-white p-6 rounded-lg shadow-md">
+              <h3 className="text-lg font-semibold mb-2 text-gray-700">Dépensé</h3>
+              <p className="text-3xl font-bold text-rose-600">{budget.spent.toLocaleString()}€</p>
+            </div>
+            
+            <div className="bg-white p-6 rounded-lg shadow-md">
+              <h3 className="text-lg font-semibold mb-2 text-gray-700">Restant</h3>
+              <p className="text-3xl font-bold text-green-600">{budget.remaining.toLocaleString()}€</p>
+            </div>
+          </div>
+          
+          <div className="bg-white rounded-lg shadow-md overflow-hidden">
+            <table className="min-w-full divide-y divide-gray-200">
+              <thead className="bg-gray-50">
+                <tr>
+                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
+                    Catégorie
+                  </th>
+                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
+                    Budget alloué
+                  </th>
+                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
+                    Dépensé
+                  </th>
+                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
+                    Restant
+                  </th>
+                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
+                    Progression
+                  </th>
+                </tr>
+              </thead>
+              <tbody className="bg-white divide-y divide-gray-200">
+                {budget.categories.map((category, index) => (
+                  <tr key={index}>
+                    <td className="px-6 py-4 whitespace-nowrap">
+                      <div className="text-sm font-medium text-gray-900">{category.name}</div>
+                    </td>
+                    <td className="px-6 py-4 whitespace-nowrap">
+                      <div className="text-sm text-gray-900">{category.allocated.toLocaleString()}€</div>
+                    </td>
+                    <td className="px-6 py-4 whitespace-nowrap">
+                      <div className="text-sm text-gray-900">{category.spent.toLocaleString()}€</div>
+                    </td>
+                    <td className="px-6 py-4 whitespace-nowrap">
+                      <div className="text-sm text-gray-900">{(category.allocated - category.spent).toLocaleString()}€</div>
+                    </td>
+                    <td className="px-6 py-4 whitespace-nowrap">
+                      <div className="w-full bg-gray-200 rounded-full h-2.5">
+                        <div 
+                          className={`h-2.5 rounded-full ${
+                            (category.spent / category.allocated) > 0.9 ? 'bg-red-600' : 
+                            (category.spent / category.allocated) > 0.7 ? 'bg-yellow-600' : 
+                            'bg-green-600'
+                          }`} 
+                          style={{ width: `${(category.spent / category.allocated) * 100}%` }}
+                        ></div>
+                      </div>
+                    </td>
+                  </tr>
+                ))}
+              </tbody>
+            </table>
+          </div>
+        </div>
+      )}
+      
+      {/* Guests Tab */}
+      {activeTab === 'guests' && (
+        <div>
+          <div className="flex justify-between items-center mb-6">
+            <h2 className="text-xl font-semibold text-gray-800">Liste des invités</h2>
+            <button className="px-4 py-2 bg-rose-600 text-white rounded-md hover:bg-rose-700 transition duration-300">
+              Ajouter un invité
+            </button>
+          </div>
+          
+          <div className="bg-white rounded-lg shadow-md overflow-hidden">
+            <table className="min-w-full divide-y divide-gray-200">
+              <thead className="bg-gray-50">
+                <tr>
+                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
+                    Nom
+                  </th>
+                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
+                    Côté
+                  </th>
+                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
+                    Nombre
+                  </th>
+                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
+                    Statut
+                  </th>
+                  <th scope="col" className="relative px-6 py-3">
+                    <span className="sr-only">Actions</span>
+                  </th>
+                </tr>
+              </thead>
+              <tbody className="bg-white divide-y divide-gray-200">
+                {guestList.map((guest) => (
+                  <tr key={guest.id}>
+                    <td className="px-6 py-4 whitespace-nowrap">
+                      <div className="text-sm font-medium text-gray-900">{guest.name}</div>
+                    </td>
+                    <td className="px-6 py-4 whitespace-nowrap">
+                      <div className="text-sm text-gray-500">{guest.side === 'bride' ? 'Mariée' : 'Marié'}</div>
+                    </td>
+                    <td className="px-6 py-4 whitespace-nowrap">
+                      <div className="text-sm text-gray-500">{guest.count}</div>
+                    </td>
+                    <td className="px-6 py-4 whitespace-nowrap">
+                      <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
+                        guest.status === 'confirmed' ? 'bg-green-100 text-green-800' : 
+                        guest.status === 'pending' ? 'bg-yellow-100 text-yellow-800' : 
+                        'bg-red-100 text-red-800'
+                      }`}>
+                        {guest.status === 'confirmed' ? 'Confirmé' : guest.status === 'pending' ? 'En attente' : 'Décliné'}
+                      </span>
+                    </td>
+                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
+                      <button className="text-rose-600 hover:text-rose-900 mr-4">Modifier</button>
+                      <button className="text-gray-600 hover:text-gray-900">Supprimer</button>
+                    </td>
+                  </tr>
+                ))}
+              </tbody>
+            </table>
+          </div>
+        </div>
+      )}
+      
+      {/* Providers Tab */}
+      {activeTab === 'providers' && (
+        <div>
+          <div className="flex justify-between items-center mb-6">
+            <h2 className="text-xl font-semibold text-gray-800">Prestataires</h2>
+            <button className="px-4 py-2 bg-rose-600 text-white rounded-md hover:bg-rose-700 transition duration-300">
+              Ajouter un prestataire
+            </button>
+          </div>
+          
+          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
+            {providers.map((provider) => (
+              <div key={provider.id} className="bg-white rounded-lg shadow-md overflow-hidden">
+                <div className="p-6">
+                  <div className="flex justify-between items-start mb-4">
+                    <div>
+                      <h3 className="text-lg font-semibold text-gray-900">{provider.name}</h3>
+                      <p className="text-sm text-gray-500">{provider.category}</p>
+                    </div>
+                    <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
+                      provider.status === 'confirmed' ? 'bg-green-100 text-green-800' : 
+                      'bg-yellow-100 text-yellow-800'
+                    }`}>
+                      {provider.status === 'confirmed' ? 'Confirmé' : 'En attente'}
+                    </span>
+                  </div>
+                  <div className="mb-4">
+                    <p className="text-sm text-gray-600">
+                      <span className="font-medium">Contact:</span> {provider.contact}
+                    </p>
+                  </div>
+                  <div className="flex justify-end space-x-2">
+                    <button className="px-3 py-1 bg-gray-100 text-gray-700 rounded hover:bg-gray-200 transition duration-300">
+                      Détails
+                    </button>
+                    <button className="px-3 py-1 bg-rose-100 text-rose-700 rounded hover:bg-rose-200 transition duration-300">
+                      Contacter
+                    </button>
+                  </div>
+                </div>
+              </div>
+            ))}
+          </div>
+        </div>
+      )}
     </div>
   );
 };
 
-export default Dashboard;
+export default Dashboard;