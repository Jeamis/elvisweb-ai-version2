import React from 'react';
import { Check, Star, Calculator, FileText, Search, PenTool, Code, Rocket, ArrowRight } from 'lucide-react';
import { ServicePack } from '../types';

interface WebCreationPageProps {
  onOrder: (pack: ServicePack) => void;
  packs: ServicePack[];
  onNavigate?: (page: any) => void;
}

export default function WebCreationPage({ onOrder, packs, onNavigate }: WebCreationPageProps) {
  
  const processSteps = [
    {
        icon: <Search size={24} />,
        title: "1. Audit & Brief",
        desc: "Nous analysons votre activité, vos concurrents et vos objectifs pour définir la meilleure structure."
    },
    {
        icon: <PenTool size={24} />,
        title: "2. Webdesign UI/UX",
        desc: "Création d'une maquette moderne et persuasive, validée ensemble avant le développement."
    },
    {
        icon: <Code size={24} />,
        title: "3. Développement",
        desc: "Intégration technique sur WordPress, optimisation SEO et configuration responsive."
    },
    {
        icon: <Rocket size={24} />,
        title: "4. Mise en ligne",
        desc: "Tests finaux, formation à l'administration et lancement officiel de votre site."
    }
  ];

  return (
    <div className="pt-24 pb-20 bg-slate-50 min-h-screen">
      
      {/* Header Specific */}
      <div className="bg-white pb-16 pt-10 mb-16 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <span className="inline-block py-1 px-3 rounded-full bg-blue-50 text-elvis-blue text-xs font-bold uppercase tracking-wider mb-4">
               Site Web
            </span>
            <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 mb-6">
                Création de site web <span className="text-elvis-blue">professionnelle</span>
            </h1>
            <p className="text-lg text-slate-600 max-w-3xl mx-auto mb-8">
                Choisissez le pack qui correspond à votre activité et bénéficiez d'un site moderne, optimisé et livré clé en main. 
                <br />
                <span className="text-red-500 font-medium text-sm block mt-2">🎯 Nos offres incluent : développement complet, intégration des contenus, référencement de base et accompagnement personnalisé.</span>
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <button className="flex items-center gap-2 bg-elvis-blue hover:bg-blue-600 text-white px-8 py-3.5 rounded-full font-bold transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                    <Calculator size={20} />
                    Calculer mon prix
                </button>
                <button 
                  onClick={() => document.getElementById('contact')?.scrollIntoView()}
                  className="flex items-center gap-2 bg-white hover:bg-gray-50 text-slate-800 border border-slate-200 px-8 py-3.5 rounded-full font-bold transition-all shadow-sm hover:shadow-md"
                >
                    <FileText size={20} />
                    Demander un devis
                </button>
            </div>
        </div>
      </div>

      {/* Packs Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {packs.map((pack) => (
                <div key={pack.id} className="bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col relative group">
                    
                    {/* Mockup Container with Gradient */}
                    <div className={`h-56 relative overflow-hidden p-6 flex items-center justify-center ${pack.isPopular ? 'bg-gradient-to-br from-blue-600 to-indigo-600' : 'bg-gradient-to-br from-blue-50 to-indigo-100'}`}>
                         <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
                         <img 
                            src={pack.image} 
                            alt={pack.title}
                            className="relative z-10 w-full h-full object-cover rounded-xl shadow-2xl transform group-hover:scale-105 group-hover:-rotate-1 transition-transform duration-500"
                         />
                         {pack.isPopular && (
                            <div className="absolute top-4 left-4 bg-white/20 backdrop-blur-md text-white px-3 py-1 rounded-full text-xs font-bold border border-white/30">
                                Best Seller
                            </div>
                         )}
                    </div>

                    <div className="p-8 flex-1 flex flex-col text-center">
                        <span className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Création de sites web</span>
                        <h3 className="text-2xl font-bold text-slate-900 mb-2">{pack.title}</h3>
                        <div className="text-3xl font-extrabold text-elvis-blue mb-6">
                            {pack.price.toLocaleString('fr-FR')} €
                        </div>

                        <p className="text-slate-600 text-sm leading-relaxed mb-6 min-h-[60px]">
                            {pack.description}
                        </p>

                        <div className="border-t border-slate-100 pt-6 mb-8 flex-1">
                             <ul className="space-y-3 text-left">
                                {pack.features.map((feature, idx) => (
                                    <li key={idx} className="flex items-start gap-3 text-sm text-slate-700">
                                        <Check size={16} className="text-green-500 mt-0.5 shrink-0" strokeWidth={3} />
                                        <span>{feature}</span>
                                    </li>
                                ))}
                             </ul>
                        </div>

                        <button 
                            onClick={() => onOrder(pack)}
                            className="w-full bg-elvis-blue hover:bg-blue-600 text-white py-4 rounded-xl font-bold shadow-lg shadow-blue-500/30 transition-all transform hover:-translate-y-1"
                        >
                            Configurer mon site
                        </button>
                    </div>
                </div>
            ))}
        </div>
      </div>

      {/* PROCESS SECTION */}
      <section className="bg-white py-24 border-y border-slate-100">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
                <span className="text-elvis-blue font-bold text-xs uppercase tracking-wider mb-2 block">Méthodologie</span>
                <h2 className="text-3xl font-extrabold text-slate-900">Comment nous travaillons ?</h2>
                <p className="text-slate-500 mt-2">Un processus clair en 4 étapes pour un lancement réussi.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                {processSteps.map((step, idx) => (
                    <div key={idx} className="relative flex flex-col items-center text-center group">
                        {/* Connecting Line (hidden on mobile) */}
                        {idx !== processSteps.length - 1 && (
                            <div className="hidden md:block absolute top-8 left-[60%] w-[80%] h-0.5 bg-slate-100 -z-10"></div>
                        )}
                        
                        <div className="w-16 h-16 bg-blue-50 text-elvis-blue rounded-2xl flex items-center justify-center mb-6 shadow-sm group-hover:bg-elvis-blue group-hover:text-white transition-all duration-300 transform group-hover:-translate-y-1">
                            {step.icon}
                        </div>
                        <h3 className="text-lg font-bold text-slate-900 mb-3">{step.title}</h3>
                        <p className="text-sm text-slate-500 leading-relaxed px-2">
                            {step.desc}
                        </p>
                    </div>
                ))}
            </div>
         </div>
      </section>

      {/* REALISATIONS SECTION (Updated to match screenshot) */}
      <section className="py-24 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
               <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
                   <div>
                        <h2 className="text-3xl font-extrabold text-slate-900 mb-2">Nos dernières réalisations</h2>
                        <p className="text-slate-600">Découvrez la qualité de nos livrables.</p>
                   </div>
                   <button 
                        onClick={() => onNavigate ? onNavigate('portfolio') : document.getElementById('portfolio')?.scrollIntoView()}
                        className="flex items-center gap-2 text-elvis-blue font-bold hover:underline group"
                   >
                       Voir tout le portfolio <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform"/>
                   </button>
               </div>

               <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                   {/* Project 1: Architecture & Design */}
                   <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group cursor-pointer">
                       <div className="h-56 bg-gray-200 relative overflow-hidden">
                           <img 
                            src="https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                            alt="Architecture Design" 
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                           />
                           <div className="absolute top-4 right-4 bg-white/95 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-slate-800 shadow-sm">
                               Site Vitrine
                           </div>
                       </div>
                       <div className="p-6">
                           <h3 className="font-bold text-lg text-slate-900 mb-1">Architecture & Design</h3>
                           <p className="text-sm text-slate-500 font-medium">Refonte UX/UI complète</p>
                       </div>
                   </div>

                   {/* Project 2: Boutique Mode Bio */}
                   <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group cursor-pointer">
                       <div className="h-56 bg-gray-200 relative overflow-hidden">
                           <img 
                            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                            alt="Boutique Mode" 
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                           />
                           <div className="absolute top-4 right-4 bg-white/95 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-slate-800 shadow-sm">
                               E-Commerce
                           </div>
                       </div>
                       <div className="p-6">
                           <h3 className="font-bold text-lg text-slate-900 mb-1">Boutique Mode Bio</h3>
                           <p className="text-sm text-slate-500 font-medium">Migration & SEO</p>
                       </div>
                   </div>

                   {/* Project 3: Cabinet Conseil */}
                   <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group cursor-pointer">
                       <div className="h-56 bg-gray-200 relative overflow-hidden">
                           <img 
                            src="https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                            alt="Cabinet Conseil" 
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                           />
                           <div className="absolute top-4 right-4 bg-white/95 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-slate-800 shadow-sm">
                               Corporate
                           </div>
                       </div>
                       <div className="p-6">
                           <h3 className="font-bold text-lg text-slate-900 mb-1">Cabinet Conseil</h3>
                           <p className="text-sm text-slate-500 font-medium">Site multilingue</p>
                       </div>
                   </div>
               </div>
          </div>
      </section>

      {/* Footer Info */}
      <div className="mt-16 text-center text-sm text-slate-500 max-w-4xl mx-auto space-y-2 px-4">
            <p className="flex items-center justify-center gap-2 flex-wrap">
                💡 Tous nos sites sont développés sous <strong>WordPress</strong>, optimisés pour le <strong>référencement naturel</strong> et livrés avec <strong>formation à la gestion du contenu</strong>.
            </p>
            <p className="flex items-center justify-center gap-2 flex-wrap">
                🎯 Elvis Web, partenaire officiel <strong>LWS</strong>, garantit un hébergement rapide, sécurisé et 100% français.
            </p>
      </div>
    </div>
  );
}