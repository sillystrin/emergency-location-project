import React, { useState, useEffect } from 'react';
import { Shield, Phone, Search, Moon, Sun } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import Encoder from './components/Encoder';
import Decoder from './components/Decoder';

export default function App() {
  const [activeTab, setActiveTab] = useState<'encoder' | 'decoder'>('encoder');
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.has('c')) {
      setActiveTab('decoder');
    }
  }, []);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  return (
    <div className={`min-h-screen ${isDarkMode ? 'bg-[#121111] text-gray-100' : 'bg-gray-50 text-gray-900'} font-sans flex flex-col selection:bg-blue-200 selection:text-blue-900 transition-colors duration-300`}>
      <header className={`${isDarkMode ? 'bg-[#1a1919] border-gray-800' : 'bg-white border-gray-200'} border-b sticky top-0 z-10 transition-colors duration-300`}>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-[#1a73e8] rounded-lg flex items-center justify-center shadow-sm">
              <Shield className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-xl font-bold tracking-tight text-gray-900 dark:text-white transition-colors duration-300">location translator</h1>
          </div>
          
          <div className="flex items-center gap-4">
            <div className={`flex ${isDarkMode ? 'bg-gray-800' : 'bg-gray-100'} p-1 rounded-xl transition-colors duration-300`}>
              <button
                onClick={() => setActiveTab('encoder')}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  activeTab === 'encoder'
                    ? (isDarkMode ? 'bg-gray-700 text-white shadow-sm' : 'bg-white text-gray-900 shadow-sm ring-1 ring-black/5')
                    : (isDarkMode ? 'text-gray-400 hover:text-gray-200 hover:bg-gray-700/50' : 'text-gray-500 hover:text-gray-700 hover:bg-gray-200/50')
                }`}
              >
                <Phone className="w-4 h-4" />
                Caller
              </button>
              <button
                onClick={() => setActiveTab('decoder')}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  activeTab === 'decoder'
                    ? (isDarkMode ? 'bg-gray-700 text-white shadow-sm' : 'bg-white text-gray-900 shadow-sm ring-1 ring-black/5')
                    : (isDarkMode ? 'text-gray-400 hover:text-gray-200 hover:bg-gray-700/50' : 'text-gray-500 hover:text-gray-700 hover:bg-gray-200/50')
                }`}
              >
                <Search className="w-4 h-4" />
                Dispatch
              </button>
            </div>
            
            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className={`p-2 rounded-full ${isDarkMode ? 'bg-gray-800 text-yellow-400 hover:bg-gray-700' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'} transition-colors duration-300`}
              aria-label="Toggle dark mode"
            >
              {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center p-4 sm:p-8 relative overflow-hidden">
        {/* Decorative background elements */}
        <div className={`absolute top-1/4 left-1/4 w-96 h-96 ${isDarkMode ? 'bg-blue-900/20' : 'bg-blue-100'} rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob transition-colors duration-300`} />
        <div className={`absolute top-1/3 right-1/4 w-96 h-96 ${isDarkMode ? 'bg-sky-900/20' : 'bg-sky-100'} rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000 transition-colors duration-300`} />
        <div className={`absolute -bottom-8 left-1/3 w-96 h-96 ${isDarkMode ? 'bg-indigo-900/20' : 'bg-indigo-100'} rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000 transition-colors duration-300`} />

        <div className="w-full relative z-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10, filter: 'blur(4px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -10, filter: 'blur(4px)' }}
              transition={{ duration: 0.2 }}
            >
              {activeTab === 'encoder' ? <Encoder /> : <Decoder />}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
      
    <footer className="py-10 text-center">
  <div className="max-w-xl mx-auto px-6">
    
    {/* High-Visibility Privacy Statement */}
    <p className="text-base font-bold text-gray-900 dark:text-gray-100 mb-1 transition-colors duration-300">
      We do not store your location.
    </p>
    <p className="text-sm text-gray-600 dark:text-gray-400 mb-6 transition-colors duration-300">
      All conversions happen locally on your device.
    </p>

    {/* Thin separator line that works on both modes */}
    <div className="pt-4 border-t border-gray-200">
      <p className="text-[11px] text-gray-400 tracking-tight mb-2">
        Beta Prototype: For demonstration only. <br />
        Always stay on the line with emergency services.
      </p>
      <a 
        href="https://github.com/sillystrin/emergency-location-project" 
        target="_blank" 
        rel="noopener noreferrer" 
        className="text-[11px] text-blue-500 hover:text-blue-600 dark:text-blue-400 dark:hover:text-blue-300 transition-colors"
      >
        Open Source Protocol
      </a>
    </div>

  </div>
</footer>
    </div>
  );
}
