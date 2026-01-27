import React from 'react';
    import { CheckCircle, Circle, ArrowRight } from 'lucide-react';

    const Roadmap = () => {
      const steps = [
        {
          title: "Découverte & Stratégie",
          description: "Analyse de vos besoins et définition des objectifs",
          duration: "Jour 1",
          completed: true
        },
        {
          title: "Développement",
          description: "Développement avec les dernières technologies",
          duration: "4 jours",
          completed: false
        },
        {
          title: "Tests & Optimisation",
          description: "Tests complets, optimisation des performances et corrections",
          duration: "7 jours",
          completed: false
        },
        {
          title: "Lancement & Support",
          description: "Mise en ligne, formation et support continu pour votre équipe",
          duration: "7 jours",
          completed: false
        }
          // {
        //   title: "Design & Prototypage",
        //   description: "Création des maquettes, design system et prototypes interactifs",
        //   duration: "4 jours",
        //   completed: true
        // },
      ];

      return (
        <section className="pt-40 bg-zinc-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                Notre Feuille de Route
              </h2>
              <p className="text-xl text-zinc
              -300 max-w-3xl mx-auto">
                Un processus éprouvé pour transformer votre vision en réalité digitale
              </p>
            </div>

            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 via-blue-400 to-zinc
              -600 transform md:-translate-x-0.5"></div>

              <div className="space-y-10">
                {steps.map((step, index) => (
                  <div
                    key={index}
                    className={`relative flex items-center ${
                      index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                    }`}
                  >
                    {/* Timeline dot */}
                    <div className="absolute left-8 md:left-1/2 w-4 h-4 transform -translate-x-2 md:-translate-x-2 z-10">
                      {step.completed ? (
                        <CheckCircle className="w-4 h-4 text-blue-500 fill-current" />
                      ) : (
                        <Circle className="w-4 h-4 text-zinc
                        -600" />
                      )}
                    </div>

                    {/* Content card */}
                    <div className={`ml-16 md:ml-0 md:w-5/12 ${index % 2 === 0 ? 'md:mr-auto md:pr-8' : 'md:ml-auto md:pl-8'}`}>
                      <div className="bg-zinc
                      -800/50 backdrop-blur-sm rounded-xl p-6 border border-zinc
                      -700 hover:border-blue-500/50 transition-all duration-300">
                        <div className="flex items-center justify-between mb-3">
                          <h3 className="text-lg font-bold text-white">{step.title}</h3>
                          {/* <span className="text-xs text-blue-400 bg-blue-500/20 px-3 py-1 rounded-full">
                            {step.duration}
                          </span> */}
                        </div>
                        <p className="text-zinc
                        -300 leading-relaxed">{step.description}</p>
                        {/* <span className="text-xs text-blue-400 bg-blue-500/20 px-3 py-1 rounded-full">
                            {step.duration}
                          </span> */}
                      </div>
                    </div>

                    {/* Arrow for larger screens */}
                    {/* {index < steps.length - 1 && (
                      <div className="hidden md:block absolute left-1/2 top-16 transform -translate-x-1/2">
                        <ArrowRight className="w-6 h-6 text-blue-400 transform rotate-90" />
                      </div>
                    )} */}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      );
    };

    export default Roadmap;