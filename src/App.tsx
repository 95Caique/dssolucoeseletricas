/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Navbar, Hero, Services, SecuritySection, About, Differentials, Contact, Footer } from './components/Layout';
import { Phone } from 'lucide-react';
import React, { Suspense } from 'react';

const Chatbot = React.lazy(() => import('./components/Chatbot'));

export default function App() {
  return (
    <div className="min-h-screen selection:bg-brand-blue/20 selection:text-brand-blue">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <SecuritySection />
        <About />
        <Differentials />
        <Contact />
      </main>
      <Suspense fallback={null}>
        <Chatbot />
      </Suspense>
      <a 
        href="https://wa.me/5562985834949" 
        target="_blank" 
        rel="noreferrer"
        className="fixed bottom-6 right-6 z-50 w-16 h-16 bg-green-500 text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform animate-bounce"
        title="Fale conosco no WhatsApp"
      >
        <Phone size={28} />
      </a>
      <Footer />
    </div>
  );
}
