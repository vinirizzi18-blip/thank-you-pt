
import React from 'react';

const ThankYouHero: React.FC = () => {
  return (
    <section className="relative flex flex-col md:flex-row min-h-screen overflow-hidden">
      {/* Lado Esquerdo - Conteúdo de Texto */}
      <div className="w-full md:w-1/2 flex items-center justify-center p-8 md:p-16 lg:p-24 bg-black">
        <div className="max-w-xl animate-fade-in">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-[#4ADE80] mb-8 leading-tight tracking-tight uppercase">
            Obrigado pela tua compra!
          </h1>
          <p className="text-xl md:text-2xl lg:text-3xl font-semibold text-white leading-relaxed opacity-95">
            O teu pagamento foi confirmado com sucesso e o acesso a todos os teus materiais já foi enviado para o teu e-mail.
          </p>
        </div>
      </div>

      {/* Lado Direito - Imagem de Destaque */}
      <div className="w-full md:w-1/2 relative h-[500px] md:h-auto bg-zinc-900 overflow-hidden">
        <img 
          src="https://iili.io/fp6IG7n.png" 
          alt="Destaque do Curso" 
          className="absolute inset-0 w-full h-full object-cover object-center md:object-[center_20%] transition-transform duration-1000 hover:scale-105"
        />
        {/* Overlay para suavizar a transição com o fundo preto à esquerda em telas pequenas */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent md:bg-gradient-to-r md:from-black/40 md:to-transparent pointer-events-none"></div>
      </div>
    </section>
  );
};

export default ThankYouHero;
