import React from 'react';
    import { Star, Quote } from 'lucide-react';

    const Testimonials = () => {
      const testimonials = [
        {
          name: "Marie Dubois",
          role: "CEO, TechFlow",
          company: "TechFlow SaaS",
          content: "L'équipe StartupWeb a dépassé toutes nos attentes. Notre plateforme SaaS est maintenant utilisée par plus de 10 000 utilisateurs actifs.",
          rating: 5,
          avatar: "https://placehold.co/150x400"
        },
        {
          name: "Thomas Martin",
          role: "Fondateur",
          company: "EcoStart",
          content: "Grâce à leur expertise technique et leur compréhension de nos enjeux, nous avons lancé notre marketplace en temps record.",
          rating: 5,
          avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80"
        },
        {
          name: "Sophie Chen",
          role: "CTO",
          company: "FinanceAI",
          content: "Une équipe professionnelle qui maîtrise parfaitement les technologies modernes. Le résultat final est exceptionnel.",
          rating: 5,
          avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80"
        },
        {
          name: "Alexandre Rousseau",
          role: "Directeur Produit",
          company: "HealthTech",
          content: "Ils ont su traduire notre vision complexe en une interface intuitive. Nos utilisateurs adorent la nouvelle plateforme.",
          rating: 5,
          avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80"
        }
      ];

      return (
        <section id="testimonials" className="py-20 bg-zinc-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                Ce que disent nos clients
              </h2>
              <p className="text-xl text-zinc-300 max-w-3xl mx-auto">
                La satisfaction de nos clients est notre priorité absolue
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {testimonials.map((testimonial, index) => (
                <div
                  key={index}
                  className="bg-zinc-900/50 backdrop-blur-sm rounded-xl p-6 border border-zinc-800 hover:border-blue-500/50 transition-all duration-300"
                >
                  <div className="flex items-start gap-4 mb-4">
                    <Quote className="w-8 h-8 text-blue-400 flex-shrink-0 mt-1" />
                    <p className="text-zinc-300 text-base leading-relaxed italic">
                      "{testimonial.content}"
                    </p>
                  </div>

                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                    ))}
                  </div>

                  <div className="flex items-center gap-4">
                    <img
                      src={testimonial.avatar}
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div>
                      <h4 className="text-white font-semibold">{testimonial.name}</h4>
                      <p className="text-zinc-400 text-sm">
                        {testimonial.role}, {testimonial.company}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      );
    };

    export default Testimonials;