import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { Zap, Smartphone, Target } from 'lucide-react';

const icons = [Zap, Smartphone, Target];

const Problem = () => {
  const { t } = useLanguage();

  return (
    <section className="py-24 bg-[#0F172A]/50" id="services">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">{t.problem.title}</h2>
          <p className="text-textMuted max-w-2xl mx-auto text-lg">{t.problem.subtitle}</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {t.problem.items.map((item, index) => {
            const Icon = icons[index];
            return (
              <motion.div
                key={index}
                whileHover={{ y: -5 }}
                className="p-8 rounded-3xl bg-[#1E293B]/40 border border-white/5 hover:border-accent/30 transition-all group"
              >
                <div className="w-14 h-14 bg-accent/10 rounded-2xl flex items-center justify-center mb-6 text-accent group-hover:bg-accent group-hover:text-white transition-all">
                  <Icon size={28} />
                </div>
                <h3 className="text-xl font-bold mb-4">{item.title}</h3>
                <p className="text-textMuted leading-relaxed">{item.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Problem;
