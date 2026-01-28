import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { ExternalLink, TrendingUp } from 'lucide-react';

const Portfolio = () => {
  const { t } = useLanguage();

  return (
    <section className="py-24" id="projects">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              {t.portfolio.title}
            </h2>
            <p className="text-textMuted max-w-xl text-lg">
              {t.portfolio.subtitle}
            </p>
          </div>
          <div className="flex gap-4">
            <div className="px-6 py-3 border border-white/10 rounded-full font-semibold bg-white/5">
              7 Case Studies
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {t.portfolio.projects.map((project, index) => (
            <motion.a
              key={index}
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group relative flex flex-col bg-[#0F172A] rounded-3xl overflow-hidden border border-white/5 hover:scale-[1.02] transition-transform"
            >
              {/* IMAGE */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-[#0F172A]/20 to-transparent" />

                {/* TOP BADGES */}
                <div className="absolute top-4 left-4 right-4 flex justify-between items-center">
                  {project.isDemo && (
  <motion.span
    initial={{ scale: 1, opacity: 0.8 }}
    whileHover={{ scale: 1.1, opacity: 1 }}
    transition={{ type: "spring", stiffness: 300 }}
    className="px-3 py-1 rounded-full bg-white/10 text-[10px] font-black uppercase tracking-widest border border-white/10 group-hover:shadow-lg group-hover:shadow-accent/30"
  >
    Demo Case
  </motion.span>
)}

                  <ExternalLink
                    size={18}
                    className="text-white/60 opacity-0 group-hover:opacity-100 transition-opacity"
                  />
                </div>

                {/* BOTTOM BADGES */}
                <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center">
                  <span className="px-3 py-1 rounded bg-accent/90 text-[10px] font-black uppercase tracking-widest">
                    {project.category}
                  </span>

                  <div className="flex items-center gap-2 px-3 py-1 rounded bg-green-500/90 text-[10px] font-black uppercase tracking-widest">
                    <TrendingUp size={12} />
                    {project.results}
                  </div>
                </div>
              </div>

              {/* CONTENT */}
              <div className="p-8 flex-1 flex flex-col">
                <h3 className="text-2xl font-bold mb-3 group-hover:text-accent transition-colors">
                  {project.title}
                </h3>

                <p className="text-textMuted leading-relaxed text-sm mb-6">
                  {project.desc}
                </p>

                <div className="mt-auto pt-6 border-t border-white/5 text-xs font-bold text-accent uppercase tracking-widest">
                  Full Case Study
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
