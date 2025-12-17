import React from 'react';
import ServiceCard from './ServiceCard';
import { ServicePack } from '../types';
import { Shield, Rocket, Puzzle, Code, ArrowRight } from 'lucide-react';

interface ServicesSectionProps {
  onOrder: (pack: ServicePack) => void;
  webPacks?: ServicePack[];
  onNavigatePlugin?: () => void; // New prop to navigate to plugin page
}

export default function ServicesSection({ onOrder, webPacks, onNavigatePlugin }: ServicesSectionProps) {
  // Fallback data if props are not provided (Safety)
  const defaultWebPacks: ServicePack[] = [
    {
      id: 'vitrine-pro',
      title: 'Pack Vitrine Pro',
      price: 550,
      period: '',
      description: 'Idéal pour les indépendants et TPE. Un site vitrine rapide et élégant pour présenter votre activité.',
      features: ['Design responsive sur mesure', '5 pages clés', 'Formulaire de contact', 'Certificat SSL inclus', 'Formation prise en main (1h)'],
      category: 'web',
      image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'ecommerce-pro',
      title: 'Pack E-commerce Pro',
      price: 650,
      period: '',
      description: 'Une boutique complète pour vendre vos produits 24h/24 avec paiement sécurisé.',
      features: ['Boutique WooCommerce', 'Jusqu\'à 50 produits', 'Paiement CB / PayPal', 'Relance panier abandonné', 'Optimisation SEO Vente'],
      isPopular: true,
      category: 'web',
      image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'marketplace',
      title: 'Pack Marketplace Premium',
      price: 1500,
      period: '',
      description: 'Pour les projets ambitieux type place de marché multi-vendeurs.',
      features: ['Architecture complexe', 'Espace vendeurs', 'Système de commissions', 'Design Premium UX/UI', 'Support Prioritaire'],
      category: 'web',
      image: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    }
  ];

  const displayedWebPacks = webPacks || defaultWebPacks;

  return (
    <div className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Web Creation Section */}
        <div id="packs-web" className="mb-20">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-6">
              Investissez dans un site qui <span className="text-elvis-blue underline decoration-4 decoration-blue-200">rapporte</span>
            </h2>
            <p className="text-lg text-slate-600">
              Arrêtez de bricoler. Choisissez une solution professionnelle clé en main et concentrez-vous sur votre métier. On s'occupe de tout.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-start">
            {displayedWebPacks.map(pack => (
              <ServiceCard key={pack.id} pack={pack} onOrder={onOrder} />
            ))}
          </div>
          
          <div className="mt-12 bg-blue-50 border border-blue-100 rounded-xl p-6 flex flex-col md:flex-row items-center justify-between gap-4">
             <div className="flex items-center gap-4">
                <div className="bg-white p-3 rounded-full shadow-sm text-elvis-blue">
                   <Rocket size={24} />
                </div>
                <div>
                   <h4 className="font-bold text-slate-900">Besoin de plus rapide ?</h4>
                   <p className="text-sm text-slate-600">Option Livraison Express 72h disponible au checkout.</p>
                </div>
             </div>
             <div className="flex items-center gap-4">
                <div className="bg-white p-3 rounded-full shadow-sm text-elvis-blue">
                   <Shield size={24} />
                </div>
                <div>
                   <h4 className="font-bold text-slate-900">Garantie Technique</h4>
                   <p className="text-sm text-slate-600">Maintenance et correctifs offerts pendant 30 jours.</p>
                </div>
             </div>
          </div>
        </div>

        {/* CUSTOM PLUGIN SECTION (Replaces Marketing) */}
        <div className="bg-slate-900 rounded-3xl p-8 md:p-16 relative overflow-hidden group cursor-pointer" onClick={onNavigatePlugin}>
             {/* Background Effects */}
             <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-elvis-blue opacity-10 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2 group-hover:opacity-20 transition-opacity duration-500"></div>
             <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-purple-600 opacity-10 rounded-full blur-3xl transform -translate-x-1/2 translate-y-1/2 group-hover:opacity-20 transition-opacity duration-500"></div>
             
             <div className="relative z-10 grid md:grid-cols-2 gap-12 items-center">
                 <div>
                     <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-800 border border-slate-700 text-elvis-blue text-xs font-bold uppercase tracking-wider mb-6">
                        <Code size={16} /> Développement Sur-Mesure
                     </div>
                     <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-6 leading-tight">
                         Besoin d'une fonctionnalité <span className="text-transparent bg-clip-text bg-gradient-to-r from-elvis-blue to-purple-400">introuvable</span> ?
                     </h2>
                     <p className="text-slate-400 text-lg mb-8 leading-relaxed">
                         WordPress a ses limites, nous n'en avons pas. Nous développons des plugins sur-mesure pour automatiser vos tâches, connecter vos API ou créer des outils métiers complexes.
                     </p>
                     
                     <button 
                        onClick={(e) => { e.stopPropagation(); if (onNavigatePlugin) onNavigatePlugin(); }}
                        className="inline-flex items-center gap-2 bg-elvis-blue hover:bg-blue-600 text-white px-8 py-4 rounded-xl font-bold transition-all transform hover:-translate-y-1 shadow-lg shadow-blue-900/50"
                     >
                         Découvrir notre expertise Plugins <ArrowRight size={20} />
                     </button>
                 </div>

                 {/* Visual Representation of Plugin/Code */}
                 <div className="relative">
                     <div className="bg-slate-800/80 backdrop-blur-sm rounded-xl p-6 border border-slate-700 shadow-2xl transform md:rotate-3 transition-transform group-hover:rotate-0 duration-500">
                         <div className="flex items-center gap-2 mb-4 border-b border-slate-700 pb-4">
                             <Puzzle className="text-elvis-blue" size={24} />
                             <span className="font-mono text-sm text-slate-300">custom-plugin.php</span>
                         </div>
                         <div className="space-y-3 font-mono text-xs md:text-sm">
                             <div className="flex gap-2">
                                 <span className="text-purple-400">function</span>
                                 <span className="text-blue-300">connect_external_api</span><span className="text-slate-400">()</span> <span className="text-slate-400">{`{`}</span>
                             </div>
                             <div className="pl-4 flex gap-2">
                                 <span className="text-slate-400">$data = </span>
                                 <span className="text-green-400">API::get</span><span className="text-slate-400">('/crm/sync');</span>
                             </div>
                             <div className="pl-4 flex gap-2">
                                 <span className="text-purple-400">return</span>
                                 <span className="text-blue-300">process_orders</span><span className="text-slate-400">($data);</span>
                             </div>
                             <div className="text-slate-400">{`}`}</div>
                             <div className="text-slate-500 mt-2">// Synchronisation automatique commandes & stocks</div>
                         </div>
                     </div>

                     {/* Floating Badge */}
                     <div className="absolute -bottom-6 -left-6 bg-white text-slate-900 p-4 rounded-xl shadow-xl border border-slate-100 flex items-center gap-3 animate-bounce" style={{animationDuration: '4s'}}>
                         <div className="bg-green-100 p-2 rounded-lg text-green-600">
                             <Rocket size={20} />
                         </div>
                         <div>
                             <p className="text-xs font-bold text-slate-500 uppercase">Performance</p>
                             <p className="font-bold">Code optimisé</p>
                         </div>
                     </div>
                 </div>
             </div>
        </div>

      </div>
    </div>
  );
}