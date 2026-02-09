
import React from 'react';
import ThankYouHero from './components/ThankYouHero';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-black text-white selection:bg-green-500 selection:text-black">
      {/* Container principal sem rodapé para um visual totalmente limpo */}
      <main className="min-h-screen flex flex-col">
        <ThankYouHero />
      </main>
    </div>
  );
};

export default App;
