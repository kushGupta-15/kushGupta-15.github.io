import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { StatsProvider } from './context/StatsContext';
import { Reveal } from './components/Motion';
import CommandPalette from './components/CommandPalette';
import BeyondCode from './components/BeyondCode';

export default function App() {
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('kg_theme');
    if (saved) return saved === 'dark';
    return false; // Crisp light-themed default as requested!
  });

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('kg_theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('kg_theme', 'light');
    }
  }, [darkMode]);

  return (
    <StatsProvider>
      <div className="min-h-screen flex flex-col font-sans bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors selection:bg-accent-500/20 selection:text-accent-900 dark:selection:text-accent-200">
        <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />

        <main className="flex-1">
          <Reveal><Hero /></Reveal>
          <Reveal><About /></Reveal>
          <Reveal><Experience /></Reveal>
          <Projects />
          <Skills />
          <BeyondCode darkMode={darkMode} />
          <Reveal><Contact /></Reveal>
        </main>

        <Footer />
        <CommandPalette darkMode={darkMode} setDarkMode={setDarkMode} />
      </div>
    </StatsProvider>
  );
}
