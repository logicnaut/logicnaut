import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Globe, Menu } from 'lucide-react';

const Header = () => {
  const { lang, toggleLanguage, t } = useLanguage();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#0B0F19]/80 bg-blur border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center font-bold text-white">LN</div>
          <span className="font-bold text-xl tracking-tight hidden sm:block">Logic Naut</span>
        </div>
        
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-textMuted uppercase tracking-wider">
          <a href="#projects" className="hover:text-white transition-colors">{t.nav.projects}</a>
          <a href="#services" className="hover:text-white transition-colors">{t.nav.services}</a>
          <a href="#faq" className="hover:text-white transition-colors">{t.nav.faq}</a>
        </nav>

        <div className="flex items-center gap-4">
          <button 
            onClick={toggleLanguage}
            className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/10 hover:border-accent transition-all text-xs font-semibold bg-white/5"
          >
            <Globe size={14} />
            {lang.toUpperCase()}
          </button>
          
          <button onClick={() => window.location.href = 'mailto:logicnaut@hotmail.com'}className="bg-accent hover:bg-blue-600 px-6 py-2 rounded-full text-sm font-semibold transition-all shadow-lg shadow-accent/20"> 
            {t.nav.contact}
          </button>

          <button className="md:hidden p-2">
            <Menu size={24} />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
