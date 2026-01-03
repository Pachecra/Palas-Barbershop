import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Services } from './components/Services';
import { Gallery } from './components/Gallery';
import { ImageAnalyzer } from './components/AI/ImageAnalyzer';
import { Contact } from './components/Contact';
import { ChatBot } from './components/AI/ChatBot';

function App() {
  return (
    <main className="bg-palas-black min-h-screen text-white font-sans selection:bg-white selection:text-black">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <ImageAnalyzer />
      <Gallery />
      <Contact />
      <ChatBot />
    </main>
  );
}

export default App;
