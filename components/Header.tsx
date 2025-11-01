import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-white/80 backdrop-blur-lg sticky top-0 z-50 shadow-sm border-b border-gray-200/50">
      <div className="container mx-auto px-6 py-4 flex items-center justify-center">
        <svg className="w-10 h-10 text-[#FFD166]" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27z" fill="#FFD166"/>
            <path d="M0 0h24v24H0z" fill="none"/>
        </svg>
        <h1 className="text-3xl font-bold text-[#4A4A4A] ml-3" style={{ fontFamily: "'Quicksand', sans-serif" }}>
          Mundo de Historias Mágicas
        </h1>
      </div>
    </header>
  );
};

export default Header;
