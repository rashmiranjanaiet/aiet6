
import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Departments from './components/Departments';
import CampusLife from './components/CampusLife';
import VideoGenerator from './components/VideoGenerator';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Chatbot from './components/Chatbot';

const App: React.FC = () => {
  return (
    <div className="bg-brand-light text-brand-dark font-sans">
      <Header />
      <main>
        <Hero />
        <About />
        <Departments />
        <CampusLife />
        <VideoGenerator />
        <Contact />
      </main>
      <Footer />
      <Chatbot />
    </div>
  );
};

export default App;
