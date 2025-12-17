import React from 'react';
import { Code, Database, Lock, Zap, CheckCircle, ArrowRight, Puzzle, Server, Calculator, FileText, Star, ExternalLink } from 'lucide-react';

interface PluginPageProps {
  onOrder: () => void;
}

export default function PluginPage({ onOrder }: PluginPageProps) {
  return (
    <div className="pt-24 bg-slate-50 min-h-screen">
      
      {/* Header */}
      <div className="bg-slate-900 text-white pb-20 pt-10 mb-16 relative overflow-hidden">
        {/* Background Gradients */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-elvis-blue opacity-10 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <span className="inline-block py-1 px-3 rounded-full bg-slate-800 border border-slate-700 text-elvis-blue text-xs font-bold uppercase tracking-wider mb-6">
               <span className="flex items-center gap-2"><Code size={14}/> Développement Back-End</span>
            </span>
            <h1 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight">
                Développement de <span className="text-transparent bg-clip-text bg-gradient-to-r from-elvis-blue to-purple-400">Plugins WordPress</span> Sur-Mesure
            </h1>
            <p className="text-lg text-slate-400 max-w-3xl mx-auto mb-10 leading-relaxed">
                Votre activité a des besoins spécifiques qu'aucun plugin du marché ne peut combler ? 
                Nous développons des solutions personnalisées, sécurisées et performantes pour étendre les fonctionnalités de votre site.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <button 
                  onClick={onOrder}
                  className="flex items-center gap-2 bg-elvis-blue hover:bg-blue-600 text-white px-8 py-4 rounded-full font-bold transition-all shadow-lg shadow-blue-500/30 transform hover:-translate-y-1"
                >
                    <Calculator size={20} />
                    Estimer mon projet
                </button>
            </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        
        {/* Why Custom? */}
        <div className="grid md:grid-cols-2 gap-16 items-center mb-24">
            <div>
                <h2 className="text-3xl font-extrabold text-slate-900 mb-6">Pourquoi opter pour du sur-mesure ?</h2>
                <div className="space-y-6">
                    <div className="flex gap-4">
                        <div className="w-12 h-12 rounded-xl bg-red-50 text-red-500 flex items-center justify-center shrink-0">
                            <Zap size={24} />
                        </div>
                        <div>
                            <h3 className="font-bold text-slate-900 text-lg">Performance</h3>
                            <p className="text-slate-600 text-sm">Les plugins "tout-en-un" du marché sont souvent lourds et ralentissent votre site. Nos plugins ne contiennent que le code nécessaire à VOS besoins.</p>
                        </div>
                    </div>
                    <div className="flex gap-4">
                        <div className="w-12 h-12 rounded-xl bg-blue-50 text-elvis-blue flex items-center justify-center shrink-0">
                            <Puzzle size={24} />
                        </div>
                        <div>
                            <h3 className="font-bold text-slate-900 text-lg">Fonctionnalités Uniques</h3>
                            <p className="text-slate-600 text-sm">Calculateurs complexes, passerelles de paiement spécifiques, espace client avancé... Ne vous limitez plus aux standards.</p>
                        </div>
                    </div>
                    <div className="flex gap-4">
                        <div className="w-12 h-12 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center shrink-0">
                            <Server size={24} />
                        </div>
                        <div>
                            <h3 className="font-bold text-slate-900 text-lg">Connexions API</h3>
                            <p className="text-slate-600 text-sm">Synchronisez votre site WordPress avec votre CRM, ERP (Sage, EBP, Salesforce) ou tout autre outil tiers automatiquement.</p>
                        </div>
                    </div>
                </div>
            </div>
            
            <div className="bg-white rounded-3xl shadow-xl border border-slate-100 p-8">
                <div className="border-b border-slate-100 pb-4 mb-4 flex justify-between items-center">
                    <h3 className="font-bold text-slate-900">Autres exemples</h3>
                    <Code size={20} className="text-slate-400" />
                </div>
                <ul className="space-y-4">
                    <li className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                        <div className="flex items-center gap-2 mb-2">
                             <span className="w-2 h-2 rounded-full bg-green-500"></span>
                             <span className="font-bold text-slate-800 text-sm">Synchronisation Immobilière</span>
                        </div>
                        <p className="text-xs text-slate-500">Connecteur automatique entre un logiciel agence (Hektor) et le site WordPress pour mettre à jour les biens en temps réel.</p>
                    </li>
                    <li className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                        <div className="flex items-center gap-2 mb-2">
                             <span className="w-2 h-2 rounded-full bg-green-500"></span>
                             <span className="font-bold text-slate-800 text-sm">Espace Revendeurs B2B</span>
                        </div>
                        <p className="text-xs text-slate-500">Ajout d'une tarification dynamique sur WooCommerce selon le rôle utilisateur et le volume de commande.</p>
                    </li>
                    <li className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                        <div className="flex items-center gap-2 mb-2">
                             <span className="w-2 h-2 rounded-full bg-green-500"></span>
                             <span className="font-bold text-slate-800 text-sm">Générateur PDF Automatique</span>
                        </div>
                        <p className="text-xs text-slate-500">Création de factures et bons de livraison PDF personnalisés envoyés automatiquement par email.</p>
                    </li>
                </ul>
            </div>
        </div>

        {/* FEATURED CASE STUDY: SIMULATEUR */}
        <div className="mb-24">
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-elvis-blue text-xs font-bold uppercase tracking-wider mb-3">
               <Star size={12} fill="currentColor" /> Réalisation Récente
            </div>
            <h2 className="text-3xl font-extrabold text-slate-900">
               Digitalisation d'expertise juridique
            </h2>
          </div>

          <div className="bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden transform md:hover:scale-[1.01] transition-all duration-500">
              <div className="grid lg:grid-cols-2">
                  {/* Left: Project Preview */}
                  <div className="bg-slate-100 relative min-h-[300px] lg:min-h-full flex items-center justify-center p-8 overflow-hidden group">
                       <div className="absolute inset-0 bg-gradient-to-br from-blue-600/5 to-purple-600/5"></div>
                       {/* Mockup of a calculator interface */}
                       <div className="relative z-10 w-full max-w-md bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden">
                           <div className="bg-slate-900 px-4 py-3 flex items-center justify-between">
                                <span className="text-white font-bold text-xs">Simulateur Prestation Compensatoire</span>
                                <div className="flex gap-1">
                                    <div className="w-2 h-2 rounded-full bg-red-400"></div>
                                    <div className="w-2 h-2 rounded-full bg-amber-400"></div>
                                    <div className="w-2 h-2 rounded-full bg-green-400"></div>
                                </div>
                           </div>
                           <div className="p-6 space-y-4">
                                <div className="h-4 bg-slate-100 rounded w-3/4 mb-4"></div>
                                <div className="space-y-2">
                                    <div className="flex justify-between text-xs text-slate-500">
                                        <span>Durée du mariage</span>
                                        <span>15 ans</span>
                                    </div>
                                    <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                                        <div className="h-full w-1/2 bg-elvis-blue"></div>
                                    </div>
                                </div>
                                <div className="space-y-2">
                                     <div className="flex justify-between text-xs text-slate-500">
                                        <span>Revenus Époux A</span>
                                        <span>45 000 €</span>
                                    </div>
                                    <div className="h-8 bg-slate-50 border border-slate-200 rounded"></div>
                                </div>
                                 <div className="pt-4">
                                     <div className="h-10 bg-elvis-blue rounded w-full flex items-center justify-center text-white text-xs font-bold">CALCULER L'INDEMNITÉ</div>
                                 </div>
                           </div>
                       </div>
                  </div>

                  {/* Right: Case Study Info */}
                  <div className="p-8 lg:p-12 flex flex-col justify-center">
                      <h3 className="text-2xl font-bold text-slate-900 mb-2">Simulateur de Prestation Compensatoire</h3>
                      <p className="text-elvis-blue font-medium mb-6">Client : Cabinet Gdroit / Aurélien Bamde</p>
                      
                      <div className="space-y-6 mb-8">
                          <div>
                              <h4 className="font-bold text-slate-900 text-sm uppercase tracking-wide mb-2">Le Défi</h4>
                              <p className="text-slate-600 text-sm leading-relaxed">
                                  Transformer un fichier Excel de calculs actuariels complexes (utilisé en interne) en un plugin WordPress simple et ergonomique, utilisable directement par les visiteurs du site.
                              </p>
                          </div>
                          <div>
                              <h4 className="font-bold text-slate-900 text-sm uppercase tracking-wide mb-2">La Solution ElvisWeb</h4>
                              <p className="text-slate-600 text-sm leading-relaxed">
                                  Développement d'un moteur de calcul PHP sur-mesure optimisé. Création d'un <strong>back-office administrateur complet</strong> permettant à l'avocat de mettre à jour les taux et variables de calcul en toute autonomie sans toucher au code.
                              </p>
                          </div>
                      </div>

                      {/* Review Card */}
                      <div className="bg-slate-50 rounded-xl p-5 border border-slate-200 mb-6">
                          <div className="flex items-center gap-1 text-yellow-400 mb-2">
                              <Star size={14} fill="currentColor" />
                              <Star size={14} fill="currentColor" />
                              <Star size={14} fill="currentColor" />
                              <Star size={14} fill="currentColor" />
                              <Star size={14} fill="currentColor" />
                          </div>
                          <p className="text-xs text-slate-600 italic mb-3">
                              "Ils ont fait preuve d'une grande patience et d'un réel professionnalisme... Leur expertise a été précieuse et je les remercie sincèrement pour l'excellent travail réalisé sur mon plugin."
                          </p>
                          <div className="flex items-center gap-2">
                              <div className="w-6 h-6 rounded-full bg-blue-800 text-white flex items-center justify-center text-[10px] font-bold">C</div>
                              <span className="text-xs font-bold text-slate-900">Camille Josselin</span>
                              <span className="text-[10px] text-slate-400 flex items-center gap-1">
                                <span className="w-1 h-1 bg-slate-400 rounded-full"></span>
                                Avis Google 5/5
                              </span>
                          </div>
                      </div>

                      <a 
                         href="https://aurelienbamde.com/simulateur/" 
                         target="_blank" 
                         rel="noreferrer"
                         className="inline-flex items-center gap-2 text-elvis-blue font-bold hover:text-blue-700 transition-colors"
                      >
                          Voir le simulateur en live <ExternalLink size={16} />
                      </a>
                  </div>
              </div>
          </div>
        </div>

        {/* Process Bar */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8 md:p-12 text-center mb-20">
            <h2 className="text-2xl font-bold text-slate-900 mb-10">Notre méthodologie Dev</h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                 <div className="relative">
                     <div className="w-16 h-16 mx-auto bg-blue-50 text-elvis-blue rounded-full flex items-center justify-center font-bold text-xl mb-4">1</div>
                     <h4 className="font-bold text-slate-900">Cahier des charges</h4>
                     <p className="text-sm text-slate-500 mt-2">Définition précise des règles métiers et flux de données.</p>
                 </div>
                 <div className="relative">
                     <div className="w-16 h-16 mx-auto bg-blue-50 text-elvis-blue rounded-full flex items-center justify-center font-bold text-xl mb-4">2</div>
                     <h4 className="font-bold text-slate-900">Développement</h4>
                     <p className="text-sm text-slate-500 mt-2">Code propre, commenté et respectant les standards WordPress.</p>
                 </div>
                 <div className="relative">
                     <div className="w-16 h-16 mx-auto bg-blue-50 text-elvis-blue rounded-full flex items-center justify-center font-bold text-xl mb-4">3</div>
                     <h4 className="font-bold text-slate-900">Recette & Tests</h4>
                     <p className="text-sm text-slate-500 mt-2">Tests de charge, sécurité et compatibilité mobile.</p>
                 </div>
                 <div className="relative">
                     <div className="w-16 h-16 mx-auto bg-blue-50 text-elvis-blue rounded-full flex items-center justify-center font-bold text-xl mb-4">4</div>
                     <h4 className="font-bold text-slate-900">Maintenance</h4>
                     <p className="text-sm text-slate-500 mt-2">Suivi des mises à jour PHP/WP et correctifs.</p>
                 </div>
            </div>
        </div>

        {/* CTA Bottom */}
        <div className="text-center bg-elvis-blue rounded-3xl p-10 md:p-16 relative overflow-hidden shadow-2xl shadow-blue-500/30">
             <div className="relative z-10">
                <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-6">Vous avez une idée précise ?</h2>
                <p className="text-blue-100 text-lg mb-8 max-w-2xl mx-auto">
                    Discutons de votre fonctionnalité. Nos développeurs séniors vous répondent avec une faisabilité et un budget sous 24h.
                </p>
                <button 
                  onClick={onOrder}
                  className="bg-white text-elvis-blue px-10 py-4 rounded-xl font-bold text-lg hover:bg-slate-50 transition-all transform hover:-translate-y-1 shadow-xl"
                >
                    Demander un devis Plugin
                </button>
             </div>
             {/* Decor */}
             <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[url('https://www.transparenttextures.com/patterns/circuit-board.png')]"></div>
        </div>

      </div>
    </div>
  );
}