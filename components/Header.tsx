import React, { useState } from 'react';
    import { Menu, X } from 'lucide-react';

    const Header = () => {
      const [isMenuOpen, setIsMenuOpen] = useState(false);

      // const navItems = [
      //   { label: 'Accueil', href: '#hero' },
      //   { label: 'Réalisations', href: '#projects' },
      //   // { label: 'Avis', href: '#testimonials' },
      //   { label: 'Pricing', href: '#pricing' },
      //   // { label: 'Contact', href: '#contact' }
      // ];

      const scrollToSection = (href: string) => {
        const element = document.querySelector(href);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
        setIsMenuOpen(false);
      };

      return (
        <header className="fixed top-0 left-0 right-0 z-50 bg-zinc-900/80 backdrop-blur-md border-b border-zinc-800">
          <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              <div className="flex-shrink-0">
                <h1 className="text-lg font-bold text-white">Semicolon.</h1>
              </div>
              
              <div className="hidden md:block">
                <div className="ml-10 flex items-baseline space-x-8">
                  {/* {navItems.map((item) => (
                    <button
                      key={item.href}
                      onClick={() => scrollToSection(item.href)}
                      className="text-zinc-300 hover:text-blue-400 px-3 py-2 text-sm font-medium transition-colors duration-200"
                    >
                      {item.label}
                    </button>
                  ))} */}
                </div>
              </div>

              <div className="md:hidden">
                <button
                  onClick={() => setIsMenuOpen(!isMenuOpen)}
                  className="text-zinc-300 hover:text-white p-2"
                  aria-label="Toggle menu"
                >
                  {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
              </div>
            </div>

            {isMenuOpen && (
              <div className="md:hidden">
                <div className="px-2 pt-2 pb-3 space-y-1 bg-zinc-900/95 backdrop-blur-md">
                  {/* {navItems.map((item) => (
                    <button
                      key={item.href}
                      onClick={() => scrollToSection(item.href)}
                      className="text-zinc-300 hover:text-blue-400 block px-3 py-2 text-base font-medium w-full text-left transition-colors duration-200"
                    >
                      {item.label}
                    </button>
                  ))} */}
                </div>
              </div>
            )}
          </nav>
        </header>
      );
    };

    export default Header;