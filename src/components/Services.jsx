import React from 'react';
import { FiLayout, FiCode, FiLayers, FiCpu, FiZap, FiArrowUpRight } from 'react-icons/fi';
import { FaReact } from 'react-icons/fa';
import { servicesData } from '../data/portfolioData';

const Services = ({ setActiveSection }) => {
  const renderIcon = (iconName) => {
    switch (iconName) {
      case 'layout': return <FiLayout size={24} />;
      case 'react': return <FaReact size={24} />;
      case 'figma': return <FiLayers size={24} />;
      case 'puzzle': return <FiCode size={24} />;
      case 'zap': return <FiZap size={24} />;
      case 'cpu': return <FiCpu size={24} />;
      default: return <FiCode size={24} />;
    }
  };

  return (
    <section className="min-h-screen px-6 pt-16 pb-32 max-w-6xl mx-auto">
      {/* رأس القسم */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-mono text-xs uppercase tracking-widest">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
            {servicesData.subtitle}
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            {servicesData.title}
          </h2>
        </div>

        <p className="text-neutral-400 max-w-md text-sm sm:text-base leading-relaxed">
          {servicesData.description}
        </p>
      </div>

      {/* شبكة Bento غير متماثلة لـ 6 كروت */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
        {servicesData.services.map((service) => (
          <div
            key={service.id}
            onClick={() => setActiveSection('contact')}
            className={`group relative overflow-hidden rounded-3xl bg-[#0a0a0a] border border-neutral-800/80 p-7 sm:p-8 flex flex-col justify-between transition-all duration-500 hover:-translate-y-2 hover:border-emerald-500/50 hover:shadow-[0_20px_50px_rgba(16,185,129,0.12)] cursor-pointer ${
              service.featured ? 'lg:col-span-6' : 'lg:col-span-4'
            }`}
          >
            {/* شريط إيميرولد علوي يتمدد عند الهوفر */}
            <span className="absolute top-0 left-0 w-0 h-1 bg-linear-to-r from-emerald-500 to-teal-300 group-hover:w-full transition-all duration-500 ease-out"></span>

            {/* إضاءة زاوية خفية عند الهوفر */}
            <div className="pointer-events-none absolute -right-12 -top-12 w-40 h-40 rounded-full bg-emerald-500/10 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

            {/* رقم الكرت الضخم في الخلفية */}
            <span className="pointer-events-none absolute right-6 bottom-4 font-mono text-7xl font-black text-neutral-900/70 group-hover:text-emerald-500/10 group-hover:scale-110 transition-all duration-500 select-none">
              {service.id}
            </span>

            {/* محتوى الكرت العلوي */}
            <div className="relative z-10 space-y-5">
              <div className="flex items-center justify-between">
                <div className="p-3.5 rounded-2xl bg-neutral-900 border border-neutral-800 text-emerald-400 group-hover:bg-emerald-500 group-hover:text-neutral-950 group-hover:rotate-6 group-hover:scale-110 transition-all duration-300 shadow-lg">
                  {renderIcon(service.icon)}
                </div>

                <span className="p-2 rounded-full border border-neutral-800 text-neutral-500 group-hover:border-emerald-500/40 group-hover:text-emerald-400 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300">
                  <FiArrowUpRight size={18} />
                </span>
              </div>

              <div className="space-y-2.5">
                <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-emerald-400 transition-colors">
                  {service.title}
                </h3>
                <p className="text-neutral-400 text-sm leading-relaxed">
                  {service.description}
                </p>
              </div>
            </div>

            {/* تاقات التقنيات أسفل الكرت */}
            <div className="relative z-10 flex flex-wrap gap-2 pt-7">
              {service.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-lg bg-neutral-900/90 border border-neutral-800 text-xs font-mono text-neutral-300 group-hover:border-emerald-500/30 group-hover:text-emerald-300 transition-colors"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;
