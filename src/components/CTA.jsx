import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Mail } from 'lucide-react';

const CTA = () => {
  const { t } = useLanguage();

  return (
    <section className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="relative rounded-[3rem] bg-gradient-to-br from-accent to-indigo-700 py-20 px-8 text-center overflow-hidden shadow-2xl">
          {/* Decorative shapes */}
          <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-black/10 rounded-full translate-x-1/3 translate-y-1/3 blur-3xl" />
          
          <div className="relative z-10">
            <h2 className="text-4xl md:text-6xl font-black mb-6 leading-tight">
              {t.cta.title}
            </h2>
            <p className="text-white/80 text-xl font-medium mb-12 max-w-xl mx-auto">
              {t.cta.subtitle}
            </p>
            <button
  onClick={() => window.location.href = 'mailto:logicnaut@hotmail.com'}
  className="bg-white text-accent hover:bg-gray-100 px-10 py-5 rounded-full text-lg font-black transition-all flex items-center justify-center gap-3 mx-auto shadow-xl"
>
  <Mail size={24} />
  {t.cta.button}
</button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
