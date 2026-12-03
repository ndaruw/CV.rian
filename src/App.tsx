import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { DeployGuideModal } from './components/DeployGuideModal';

export default function App() {
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const savedTheme = localStorage.getItem('riandaru_theme');
      if (savedTheme) return savedTheme === 'dark';
      return false; // Light mode default matching the provided image
    }
    return false;
  });

  const [isDeployGuideOpen, setIsDeployGuideOpen] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
      localStorage.setItem('riandaru_theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('riandaru_theme', 'light');
    }
  }, [darkMode]);

  const toggleDarkMode = () => {
    setDarkMode((prev) => !prev);
  };

  const handleHireClick = () => {
    const contactSection = document.getElementById('kontak');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleLearnMoreClick = () => {
    const targetSection = document.getElementById('tentang');
    if (targetSection) {
      targetSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA] dark:bg-[#0B192C] text-[#1E293B] dark:text-slate-100 flex flex-col font-sans transition-colors duration-200">
      {/* Navigation Header */}
      <Navbar
        onHireClick={handleHireClick}
        onDeployGuideClick={() => setIsDeployGuideOpen(true)}
        darkMode={darkMode}
        toggleDarkMode={toggleDarkMode}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        {/* Hero Section matching the user's reference mockup */}
        <Hero
          onLearnMoreClick={handleLearnMoreClick}
          onHireClick={handleHireClick}
        />

        {/* About & Philosophy */}
        <About />

        {/* Interactive Contact Form & Direct Connection */}
        <Contact />
      </main>

      {/* Footer */}
      <Footer onOpenDeployGuide={() => setIsDeployGuideOpen(true)} />

      {/* GitHub & Vercel Publication Guide Modal */}
      <DeployGuideModal
        isOpen={isDeployGuideOpen}
        onClose={() => setIsDeployGuideOpen(false)}
      />
    </div>
  );
}
