
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-slate-800/50 backdrop-blur-sm sticky top-0 z-10 shadow-lg border-b border-slate-700">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <h1 className="text-3xl font-bold text-white tracking-wider">
            SARANI DDAC
          </h1>
          <p className="text-slate-400 hidden md:block">Screening and Assessment Proforma</p>
        </div>
      </div>
    </header>
  );
};

export default Header;
