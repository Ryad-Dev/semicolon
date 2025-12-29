import React from 'react';
    import { Check, Star } from 'lucide-react';
import { Button } from './ui/button';

    const Pricing = () => {
      const plans = [
        {
          name: "Starter",
          price: "2 500€",
          description: "Parfait pour les startups en phase de lancement",
          features: [
            "Site vitrine responsive",
            "5 pages maximum",
            "Design moderne",
            "Optimisation SEO de base",
            "Formulaire de contact",
            "Support 30 jours"
          ],
          popular: false
        },
        {
          name: "Professional",
          price: "5 500€",
          description: "Idéal pour les startups en croissance",
          features: [
            "Application web complète",
            "Pages illimitées",
            "Design sur mesure",
            "SEO avancé",
            "Intégrations API",
            "Dashboard admin",
            "Support 90 jours",
            "Formation équipe"
          ],
          popular: true
        },
        {
          name: "Enterprise",
          price: "Sur devis",
          description: "Solution complète pour les projets complexes",
          features: [
            "Plateforme SaaS complète",
            "Architecture scalable",
            "Intégrations avancées",
            "Analytics personnalisés",
            "Support prioritaire",
            "Maintenance incluse",
            "Formation complète",
            "Accompagnement dédié"
          ],
          popular: false
        }
      ];

      const scrollToHero = () => {
        const element = document.querySelector('#hero');
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      };

      return (
        <section id="pricing" className="py-20 bg-zinc-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                Nos Tarifs
              </h2>
              <p className="text-xl text-zinc-300 max-w-3xl mx-auto">
                Des solutions adaptées à chaque étape de votre croissance
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {plans.map((plan, index) => (
                <div
                  key={index}
                  className={`relative bg-zinc-800/50 backdrop-blur-sm rounded-xl p-8 border transition-all duration-300 ${
                    plan.popular
                      ? 'border-blue-500 scale-105 shadow-2xl shadow-blue-500/20'
                      : 'border-zinc-700 hover:border-blue-500/50'
                  }`}
                >
                  {plan.popular && (
                    <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                      <div className="bg-blue-500 text-white px-4 py-2 rounded-full text-sm font-semibold flex items-center gap-2">
                        <Star className="w-4 h-4 fill-current" />
                        Populaire
                      </div>
                    </div>
                  )}

                  <div className="text-center mb-8">
                    <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                    <div className="text-4xl font-bold text-blue-400 mb-2">{plan.price}</div>
                    <p className="text-zinc-300">{plan.description}</p>
                  </div>

                  <ul className="space-y-4 mb-8">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center gap-3">
                        <Check className="w-5 h-5 text-blue-400 flex-shrink-0" />
                        <span className="text-zinc-300">{feature}</span>
                      </li>
                    ))}
                  </ul>
                   <Button onClick={scrollToHero} className="w-full py-3 px-6 rounded-lg font-semibold transition-all duration-200 bg-blue-500 hover:bg-blue-600 text-white">
                     {plan.price === "Sur devis" ? "Nous contacter" : "Choisir ce plan"}
                    
                    </Button>
                  {/* <button
                    onClick={scrollToContact}
                    className={`w-full py-3 px-6 rounded-lg font-semibold transition-all duration-200 ${
                      plan.popular
                        ? 'bg-blue-500 hover:bg-blue-600 text-white'
                        : 'border border-zinc-600 hover:border-blue-400 text-white hover:bg-blue-500/10'
                    }`}
                  >
                    {plan.price === "Sur devis" ? "Nous contacter" : "Choisir ce plan"}
                  </button> */}
                </div>
              ))}
            </div>
          </div>
        </section>
      );
    };

    export default Pricing;