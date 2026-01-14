
import React, { ReactNode } from 'react';

interface CardProps {
  title: string;
  children: ReactNode;
}

const Card: React.FC<CardProps> = ({ title, children }) => {
  return (
    <div className="bg-slate-800 border border-slate-700 rounded-lg shadow-lg overflow-hidden">
      <h2 className="bg-slate-700 text-xl font-bold p-4 text-sky-300">{title}</h2>
      <div className="p-6 space-y-6">
        {children}
      </div>
    </div>
  );
};

export default Card;
