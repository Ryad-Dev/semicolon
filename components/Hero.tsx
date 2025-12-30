import React from 'react';
import { ArrowRight, Rocket } from 'lucide-react';

const Hero = () => {


  return (
    <section id="hero" >
      <div className="absolute inset-0 bg-zinc-900 opacity-10"></div>
      <div className="py-20 z-10 w-screen -ml-4 sm:-ml-6 lg:-ml-8 text-center px-4 sm:px-6 lg:px-8">

        {/* <div className="bg-zinc-800/50 backdrop-blur-sm rounded-2xl p-8 border border-zinc-700">
          <iframe
            src="https://r4twyy9o1le.typeform.com/to/TEIQ0127"
            width="100%"
            height="600"
            frameBorder="0"
            className="rounded-xl w-full"
            allowFullScreen
          />
        </div> */}
        {/* <div className="flex justify-center mb-8">
          <div className="p-4 bg-blue-500/20 rounded-full backdrop-blur-sm">
            <Rocket className="w-12 h-12 text-blue-400" />
          </div>
        </div> */}

       

        <div className="w-full h-[300px] md:h-[300px] max-w-7xl mx-auto overflow-hidden rounded-xl border-0">
          {/* <h1 className="text-2xl md:text-5xl lg:text-5xl font-bold text-white mb-6 leading-tight">
          Créons le site web
          <span className="text-blue-400 block">de startup</span>
        </h1> */}
          <div className="absolute inset-0 border-none">
            <iframe
              src="https://r4twyy9o1le.typeform.com/to/faes3EvU"
              className="w-full h-full border-none !border-0 rounded-xl"
              frameBorder="0"
              scrolling="no"
              allowFullScreen
              style={{
                border: 'none !important',
                borderTop: 'none !important',
                margin: 0,
                padding: 0,
                background: 'transparent'
              }}
            />
          </div>
        </div>



        {/* <p className="text-xl md:text-2xl text-zinc-300 mb-8 max-w-3xl mx-auto leading-relaxed">
          Nous transformons vos idées innovantes en sites web performants qui captivent vos utilisateurs et accélèrent votre croissance.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button
            // onClick={scrollToContact}
            className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-200 flex items-center gap-2 group"
          >
            Démarrer votre projet
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>

          <button
            onClick={() => document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' })}
            className="border border-zinc-600 hover:border-blue-400 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-200 backdrop-blur-sm"
          >
            Voir nos réalisations
          </button>
        </div> */}
      </div>

    </section>
  );
};

export default Hero;