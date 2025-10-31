
import React from 'react';
import Cityscape from './icons-redesigned/Cityscape';

const HeroBackground = () => (
    <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="xMidYMid slice" viewBox="0 0 800 450">
      <defs>
        <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style={{stopColor: '#fef08a', stopOpacity:1}} />
          <stop offset="100%" style={{stopColor: '#fde047', stopOpacity:1}} />
        </linearGradient>
        <linearGradient id="grad2" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" style={{stopColor: '#a5f3fc', stopOpacity:1}} />
          <stop offset="100%" style={{stopColor: '#67e8f9', stopOpacity:1}} />
        </linearGradient>
      </defs>
      <polygon points="0,0 800,0 800,200 0,250" fill="url(#grad1)" />
      <polygon points="0,250 800,200 800,450 0,450" fill="url(#grad2)" />
      <polygon points="0,0 300,0 0,300" fill="#f472b6" />
      <polygon points="800,0 500,0 800,300" fill="#38bdf8" />
      <polygon points="250,450 400,300 550,450" fill="#f9a8d4" />
    </svg>
  );

const Hero: React.FC = () => {
  return (
    <section className="relative text-center py-20 px-4 text-white overflow-hidden">
      <div className="absolute inset-0 z-0">
        <HeroBackground />
      </div>
      
      <div className="relative z-10 flex flex-col items-center space-y-3">
        <h1 className="text-3xl sm:text-4xl font-bold tracking-wide">
          SEA CUAL SEA EL MOMENTO<br />QUE ESTÉS PASANDO...
        </h1>
        <h2 className="text-5xl sm:text-6xl md:text-7xl font-extrabold" style={{letterSpacing: '0.1em'}}>
          SIEMPRE HAY
        </h2>

        <div className="flex items-center space-x-4">
           <h2 className="text-5xl sm:text-6xl md:text-7xl font-extrabold" style={{letterSpacing: '0.1em'}}>FUTURO Y ESPERANZA</h2>
           <div className="w-20 h-20 flex-shrink-0 bg-white rounded-full p-1 shadow-lg">
             <div className="bg-blue-600 rounded-full w-full h-full flex items-center justify-center">
                <svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" className="w-16 h-16">
                    <circle cx="32" cy="32" r="30" fill="none" stroke="white" strokeWidth="2.5" opacity="0.5"/>
                    <path d="M32 44 C 22 44 22 24 32 24" stroke="none" fill="white" />
                    <path d="M32 44 C 42 44 42 24 32 24" stroke="none" fill="white" />
                    <path d="M32 22 V 46" stroke="#2563eb" strokeWidth="2" strokeLinecap="round" />
                </svg>
             </div>
           </div>
        </div>
      </div>
      
      <div className="absolute bottom-0 left-0 right-0 h-24 text-blue-600 z-10">
        <Cityscape className="w-full h-full" />
      </div>
    </section>
  );
};

export default Hero;