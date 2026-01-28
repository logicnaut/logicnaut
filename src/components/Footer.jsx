import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Github, Twitter, Linkedin, Instagram } from 'lucide-react';

const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="py-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center font-bold text-white">LN</div>
            <span className="font-bold text-xl tracking-tight">Logic Naut</span>
          </div>

          <p className="text-textMuted text-sm">
            {t.footer.copy}
          </p>

          <div className="flex items-center gap-6">
            <a href="#" className="text-textMuted hover:text-accent transition-colors"><Github size={20} /></a>
            <a href="#" className="text-textMuted hover:text-accent transition-colors"><Twitter size={20} /></a>
            <a href="#" className="text-textMuted hover:text-accent transition-colors"><Linkedin size={20} /></a>
            <a href="https://www.instagram.com/logicnaut" target="_blank" rel="noopener noreferrer" className="text-textMuted hover:text-accent transition-colors"><Instagram size={20} /></a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
