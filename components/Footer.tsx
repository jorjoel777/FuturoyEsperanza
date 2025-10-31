
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-cyan-500 py-12">
      <div className="max-w-4xl mx-auto flex justify-center">
        <div className="flex items-center space-x-2">
          <div className="w-16 h-16 flex-shrink-0">
            <svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
                <circle cx="32" cy="32" r="30" fill="none" stroke="white" strokeWidth="2.5"/>
                <path d="M32 44 C 22 44 22 24 32 24" stroke="none" fill="white" />
                <path d="M32 44 C 42 44 42 24 32 24" stroke="none" fill="white" />
                <path d="M32 22 V 46" stroke="#06b6d4" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </div>
          <div className="text-white font-extrabold leading-tight">
            <span className="block text-2xl tracking-tighter" style={{letterSpacing: '0.05em'}}>FUTURO Y</span>
            <span className="block text-2xl tracking-tighter" style={{letterSpacing: '0.05em'}}>ESPERANZA</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;