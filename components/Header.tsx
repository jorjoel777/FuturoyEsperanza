
import React from 'react';
import Logo from './Logo';
import UserIcon from './icons/UserIcon';
import SearchIcon from './icons-redesigned/SearchIcon';
import PersonIcon from './icons-redesigned/PersonIcon';

const Header: React.FC = () => {
  const navItems = ['Inicio', 'Invitados', 'Registro', 'Ayuda espiritual', 'Iglesias'];

  return (
    <header className="bg-white py-4 px-4 sm:px-6 lg:px-8 border-b border-gray-100">
      <div className="max-w-5xl mx-auto flex justify-between items-center">
        <Logo />
        <nav className="hidden lg:flex items-center space-x-8">
          {navItems.map((item) => (
            <a
              key={item}
              href="#"
              className="text-gray-800 hover:text-blue-600 transition-colors text-base font-semibold"
            >
              {item}
            </a>
          ))}
        </nav>
        <div className="flex items-center space-x-5">
          <button className="text-gray-700 hover:text-blue-600">
            <SearchIcon />
          </button>
          <button className="text-gray-700 hover:text-blue-600">
            <PersonIcon />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;