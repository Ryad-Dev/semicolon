import React from 'react';
    import { Github, Linkedin, Twitter, Mail } from 'lucide-react';

    const Footer = () => {
      const scrollToSection = (href: string) => {
        const element = document.querySelector(href);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      };

      return (
        <footer className="bg-zinc-900 border-t border-zinc-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {/* Brand */}
              <div className="col-span-1 md:col-span-2">
                <h3 className="text-2xl font-bold text-white mb-4">Semicolon.</h3>
                <p className="text-zinc-300 mb-6 max-w-md">
                  Nous créons des sites web exceptionnels pour les startups ambitieuses. 
                  Transformez votre vision en réalité digitale avec notre expertise.
                </p>
                {/* <div className="flex space-x-4">
                  <a
                    href="https://github.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 bg-zinc-800 hover:bg-blue-500 rounded-lg transition-colors"
                    aria-label="GitHub"
                  >
                    <Github className="w-5 h-5 text-zinc-300 hover:text-white" />
                  </a>
                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 bg-zinc-800 hover:bg-blue-500 rounded-lg transition-colors"
                    aria-label="LinkedIn"
                  >
                    <Linkedin className="w-5 h-5 text-zinc-300 hover:text-white" />
                  </a>
                  <a
                    href="https://twitter.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 bg-zinc-800 hover:bg-blue-500 rounded-lg transition-colors"
                    aria-label="Twitter"
                  >
                    <Twitter className="w-5 h-5 text-zinc-300 hover:text-white" />
                  </a>
                  <a
                    href="mailto:contact@startupweb.fr"
                    className="p-2 bg-zinc-800 hover:bg-blue-500 rounded-lg transition-colors"
                    aria-label="Email"
                  >
                    <Mail className="w-5 h-5 text-zinc-300 hover:text-white" />
                  </a>
                </div> */}
              </div>

              {/* Navigation */}
              <div>
                <h4 className="text-white font-semibold mb-4">Navigation</h4>
                <ul className="space-y-2">
                  <li>
                    <button
                      onClick={() => scrollToSection('#hero')}
                      className="text-zinc-300 hover:text-blue-400 transition-colors"
                    >
                      Accueil
                    </button>
                  </li>
                  <li>
                    <button
                      onClick={() => scrollToSection('#projects')}
                      className="text-zinc-300 hover:text-blue-400 transition-colors"
                    >
                      Réalisations
                    </button>
                  </li>
                  {/* <li>
                    <button
                      onClick={() => scrollToSection('#testimonials')}
                      className="text-zinc-300 hover:text-blue-400 transition-colors"
                    >
                      Avis
                    </button>
                  </li> */}
                  <li>
                    <button
                      onClick={() => scrollToSection('#pricing')}
                      className="text-zinc-300 hover:text-blue-400 transition-colors"
                    >
                      Pricing
                    </button>
                  </li>
                  {/* <li>
                    <button
                      onClick={() => scrollToSection('#contact')}
                      className="text-zinc-300 hover:text-blue-400 transition-colors"
                    >
                      Contact
                    </button>
                  </li> */}
                </ul>
              </div>

              {/* Legal */}
              <div>
                <h4 className="text-white font-semibold mb-4">Légal</h4>
                <ul className="space-y-2">
                  <li>
                    <a href="#" className="text-zinc-300 hover:text-blue-400 transition-colors">
                      Sécurité & Confidentialité
                    </a>
                  </li>
                  <li>
                    <a href="#" className="text-zinc-300 hover:text-blue-400 transition-colors">
                      Conditions d'utilisation
                    </a>
                  </li>
                  <li>
                    <a href="#" className="text-zinc-300 hover:text-blue-400 transition-colors">
                      Mentions légales
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            <div className="border-t border-zinc-800 mt-8 pt-8 text-center">
              <p className="text-zinc-400">
                © 2026 Semicolon. Tous droits réservés.
              </p>
            </div>
          </div>
        </footer>
      );
    };

    export default Footer;