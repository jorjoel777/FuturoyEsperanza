
import React from 'react';

const Logo: React.FC = () => {
  return (
    <div className="flex items-center space-x-2 cursor-pointer" onClick={() => window.location.href = '/'}>
      <div className="w-12 h-12 flex-shrink-0">
         <svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
            <circle cx="32" cy="32" r="30" fill="none" stroke="#2563eb" strokeWidth="2.5"/>
            <path d="M32 44 C 22 44 22 24 32 24" stroke="none" fill="#2563eb" />
            <path d="M32 44 C 42 44 42 24 32 24" stroke="none" fill="#2563eb" />
            <path d="M32 22 V 46" stroke="white" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </div>
      <div className="text-blue-600 font-extrabold leading-tight">
        <span className="block text-xl tracking-tighter" style={{letterSpacing: '0.05em'}}>FUTURO Y</span>
        <span className="block text-xl tracking-tighter" style={{letterSpacing: '0.05em'}}>ESPERANZA</span>
      </div>
    </div>
  );
};

export default Logo;