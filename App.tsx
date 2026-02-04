import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import MenuSection from './components/Menu';
import Reviews from './components/Reviews';
import Contact from './components/Contact';
import AIChef from './components/AIChef';

function App() {
  return (
    <div className="min-h-screen bg-stone-50">
      <Header />
      <main>
        <Hero />
        <MenuSection />
        <Reviews />
        <Contact />
      </main>
      <footer className="bg-stone-950 py-8 text-center text-stone-500 text-sm">
        <p>&copy; {new Date().getFullYear()} Mimi's Cafe. All rights reserved.</p>
        <p className="mt-2">Created for the community of Bethel.</p>
      </footer>
      <AIChef />
    </div>
  );
}

export default App;