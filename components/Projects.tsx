import React from 'react';
import { ExternalLink, Globe } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: "coursQuiz",
      description: "Plateforme SaaS complète pour la gestion de projets avec tableau de bord analytique avancé",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      url: "https://coursquiz.com",
      tags: ["React", "Node.js", "PostgreSQL"]
    },
    {
      title: "EcoStart Marketplace",
      description: "Marketplace écologique connectant producteurs locaux et consommateurs responsables",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      url: "https://ecostart-demo.com",
      tags: ["Next.js", "Stripe", "MongoDB"]
    },
    {
      title: "FinanceAI Dashboard",
      description: "Application d'analyse financière alimentée par l'IA pour les startups fintech",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      url: "https://financeai-demo.com",
      tags: ["Vue.js", "Python", "TensorFlow"]
    },
    {
      title: "HealthTech Portal",
      description: "Portail de télémédecine sécurisé avec système de rendez-vous intégré",
      image: "https://placehold.co/1000x400",
      url: "https://healthtech-demo.com",
      tags: ["React", "Express", "MySQL"]
    }
  ];

  return (
    <section id="projects" className=" bg-zinc-900 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Nos Réalisations
          </h2>
          <p className="text-xl text-zinc-300 max-w-3xl mx-auto">
            Découvrez comment nous avons aidé des startups à transformer leurs idées en succès digitaux
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {projects.map((project, index) => (


            <a
            key={project.title} 
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="block" 
            // className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 font-medium transition-colors"
            >
              {/* <Globe className="w-4 h-4" />
                      Voir le site
                      <ExternalLink className="w-4 h-4" /> */}
              <div
                key={index}

                className="bg-zinc-900/50 backdrop-blur-sm rounded-xl overflow-hidden border border-zinc-800 hover:border-blue-500/50 transition-all duration-300 group"
              >
                <div className="relative overflow-hidden">
                  {/* <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  /> */}
                  <img
                    src={`https://screenshotapi.net/api?delay=2000&url=${encodeURIComponent(project.url)}&width=1200&height=630`}
                    onError={(e) => {
                      e.currentTarget.src = "https://placehold.co/1000x400?text=En+construction";
                    }}
                    alt={project.title}
                  // ... classes
                  />


                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/80 to-transparent"></div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-white mb-3">{project.title}</h3>
                  <p className="text-zinc-300 mb-4 leading-relaxed">{project.description}</p>

                  {/* <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag, tagIndex) => (
                      <span
                        key={tagIndex}
                        className="px-3 py-1 bg-blue-500/20 text-blue-400 text-sm rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div> */}


                </div>

              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;