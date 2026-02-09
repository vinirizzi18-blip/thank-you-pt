
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black py-8 px-6 border-t border-zinc-900">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-zinc-500 text-xs md:text-sm">
          &copy; {new Date().getFullYear()} Nome da Marca. Todos os direitos reservados.
        </div>
        <div className="flex gap-6 md:gap-8">
          <a href="#" className="text-zinc-500 hover:text-green-400 text-xs md:text-sm transition-colors">Termos de Uso</a>
          <a href="#" className="text-zinc-500 hover:text-green-400 text-xs md:text-sm transition-colors">Privacidade</a>
          <a href="#" className="text-zinc-500 hover:text-green-400 text-xs md:text-sm transition-colors">Suporte</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
