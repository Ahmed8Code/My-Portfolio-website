import React, { useState } from 'react';
import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaVuejs, FaNodeJs, FaChrome, FaLinux, FaPython, FaFigma } from 'react-icons/fa';
import { RiTailwindCssFill } from 'react-icons/ri';
import { BsTypescript } from 'react-icons/bs';
import { VscVscode } from 'react-icons/vsc';
import { SiVite } from 'react-icons/si';
import { skillsData } from '../data/portfolioData';

const Skills = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [hoveredSkill, setHoveredSkill] = useState(null);

  const renderIcon = (iconName) => {
    switch (iconName) {
      case 'html': return <FaHtml5 size={34} />;
      case 'css': return <FaCss3Alt size={34} />;
      case 'js': return <FaJs size={34} />;
      case 'react': return <FaReact size={34} />;
      case 'tailwind': return <RiTailwindCssFill size={34} />;
      case 'vue': return <FaVuejs size={34} />;
      case 'node': return <FaNodeJs size={34} />;
      case 'ts': return <BsTypescript size={30} />;
      case 'chrome': return <FaChrome size={32} />;
      case 'linux': return <FaLinux size={34} />;
      case 'vscode': return <VscVscode size={34} />;
      case 'python': return <FaPython size={34} />;
      case 'figma': return <FaFigma size={32} />;
      case 'vite': return <SiVite size={32} />;
      default: return null;
    }
  };

  const filteredSkills =
    selectedCategory === 'All'
      ? skillsData.skills
      : skillsData.skills.filter((skill) => skill.category === selectedCategory);

  return (
    <section className="min-h-screen px-6 pt-16 pb-32 max-w-6xl mx-auto">
      {/* رأس القسم */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-mono text-xs uppercase tracking-widest">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
            {skillsData.subtitle}
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            {skillsData.title}
          </h2>
        </div>

        <p className="text-neutral-400 max-w-md text-sm sm:text-base leading-relaxed">
          {skillsData.description}
        </p>
      </div>

      {/* أزرار الفلترة التفاعلية */}
      <div className="flex flex-wrap items-center gap-2.5 mb-10">
        {skillsData.categories.map((category) => {
          const isActive = selectedCategory === category;
          return (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-mono font-semibold transition-all duration-300 cursor-pointer ${
                isActive
                  ? 'bg-emerald-500 text-neutral-950 shadow-[0_0_20px_rgba(16,185,129,0.45)]'
                  : 'bg-neutral-900/80 text-neutral-400 border border-neutral-800 hover:border-emerald-500/40 hover:text-white'
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* شبكة كروت المهارات */}
      <div key={selectedCategory} className="animate-section grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-5">
        {filteredSkills.map((skill) => {
          const isHovered = hoveredSkill === skill.name;

          return (
            <div
              key={skill.name}
              onMouseEnter={() => setHoveredSkill(skill.name)}
              onMouseLeave={() => setHoveredSkill(null)}
              style={{
                borderColor: isHovered ? skill.color : undefined,
                boxShadow: isHovered ? `0 12px 35px -10px ${skill.color}55` : undefined,
              }}
              className="group relative overflow-hidden rounded-2xl bg-[#0a0a0a] border border-neutral-800/90 p-6 flex flex-col items-center justify-center text-center transition-all duration-300 hover:-translate-y-2 cursor-default"
            >
              {/* توهج خلفي بلون التقنية عند الهوفر */}
              <div
                style={{ backgroundColor: skill.color }}
                className="pointer-events-none absolute -bottom-10 w-28 h-28 rounded-full blur-3xl opacity-0 group-hover:opacity-25 transition-opacity duration-500"
              ></div>

              {/* الأيقونة: تاخذ لونها الأصلي عند الهوفر */}
              <div
                style={{
                  color: isHovered ? skill.color : '#a3a3a3',
                  filter: isHovered ? `drop-shadow(0 0 12px ${skill.color}80)` : 'none',
                }}
                className="mb-4 transition-all duration-300 group-hover:scale-115 group-hover:-rotate-3"
              >
                {renderIcon(skill.icon)}
              </div>

              {/* اسم التقنية */}
              <h3 className="text-sm sm:text-base font-bold text-white tracking-wide">
                {skill.name}
              </h3>

              {/* التصنيف */}
              <span className="text-[11px] font-mono text-neutral-500 mt-1">
                {skill.category}
              </span>

              {/* شريط المستوى يظهر بنعومة عند الهوفر */}
              <div className="w-full mt-4 pt-3 border-t border-neutral-800/80 flex items-center justify-between text-[11px] font-mono">
                <span className="text-neutral-500">Mastery</span>
                <span
                  style={{ color: isHovered ? skill.color : '#10b981' }}
                  className="font-bold transition-colors duration-300"
                >
                  {skill.level}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Skills;
