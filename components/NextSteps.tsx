
import React from 'react';

const NextSteps: React.FC = () => {
  const steps = [
    {
      title: "Verifica a tua Caixa de Entrada",
      desc: "Enviamos um e-mail com o assunto 'Acesso Confirmado' contendo os teus dados de login.",
      icon: "📧"
    },
    {
      title: "Entra na Comunidade",
      desc: "Não caminhes sozinha. Junta-te ao nosso grupo exclusivo de suporte e networking.",
      icon: "👥"
    },
    {
      title: "Descarrega a App",
      desc: "Podes assistir às aulas e consultar as receitas diretamente no teu telemóvel.",
      icon: "📱"
    }
  ];

  return (
    <section className="bg-[#111] py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-16 text-white">Próximos Passos</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, idx) => (
            <div key={idx} className="bg-black border border-zinc-800 p-8 rounded-2xl hover:border-green-500/50 transition-colors group">
              <div className="text-4xl mb-4 grayscale group-hover:grayscale-0 transition-all">{step.icon}</div>
              <h3 className="text-xl font-bold mb-3 text-green-400">{step.title}</h3>
              <p className="text-zinc-400 leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NextSteps;
