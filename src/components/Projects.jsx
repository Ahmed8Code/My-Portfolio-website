import React, { useState } from 'react';
import { FiGithub, FiExternalLink, FiSearch, FiFolder } from 'react-icons/fi';
import { projectsData } from '../data/portfolioData';

const Projects = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const renderMockup = (type) => {
    switch (type) {
      case 'dashboard':
        return (
          <div className="w-full h-36 rounded-xl bg-neutral-950 border border-neutral-800/90 p-3 flex flex-col justify-between overflow-hidden group-hover:border-emerald-500/40 transition-colors">
            <div className="flex items-center justify-between">
              <div className="flex gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                <span className="w-8 h-2 rounded bg-neutral-800"></span>
              </div>
              <span className="text-[10px] font-mono text-emerald-400">+24.8%</span>
            </div>
            <div className="grid grid-cols-3 gap-2 my-1">
              <div className="h-7 rounded-lg bg-neutral-900 border border-neutral-800/80 p-1.5 flex items-center">
                <span className="w-full h-1.5 rounded bg-emerald-500/40"></span>
              </div>
              <div className="h-7 rounded-lg bg-neutral-900 border border-neutral-800/80 p-1.5 flex items-center">
                <span className="w-2/3 h-1.5 rounded bg-teal-400/40"></span>
              </div>
              <div className="h-7 rounded-lg bg-neutral-900 border border-neutral-800/80 p-1.5 flex items-center">
                <span className="w-4/5 h-1.5 rounded bg-emerald-400/40"></span>
              </div>
            </div>
            <div className="flex items-end gap-1.5 h-12 pt-1">
              {[40, 70, 50, 90, 65, 100, 80].map((h, i) => (
                <div
                  key={i}
                  style={{ height: `${h}%` }}
                  className="flex-1 rounded-t bg-linear-to-t from-emerald-500/20 to-emerald-400/70 group-hover:to-emerald-400 transition-all duration-500"
                ></div>
              ))}
            </div>
          </div>
        );

      case 'quiz':
        return (
          <div className="w-full h-36 rounded-xl bg-neutral-950 border border-neutral-800/90 p-3 flex flex-col justify-between overflow-hidden group-hover:border-emerald-500/40 transition-colors">
            <div className="flex items-center justify-between text-[10px] font-mono">
              <span className="text-neutral-400">Q: 04/10</span>
              <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400">Score: 950</span>
            </div>
            <div className="w-full h-1.5 rounded-full bg-neutral-900 overflow-hidden">
              <div className="w-3/4 h-full bg-emerald-500 group-hover:w-full transition-all duration-700"></div>
            </div>
            <div className="grid grid-cols-2 gap-1.5 pt-1">
              <div className="px-2 py-1.5 rounded-lg bg-neutral-900 border border-neutral-800 text-[10px] font-mono text-neutral-400">
                A) const x = 1;
              </div>
              <div className="px-2 py-1.5 rounded-lg bg-emerald-500/15 border border-emerald-500/50 text-[10px] font-mono text-emerald-300">
                B) let x = 2; ✓
              </div>
            </div>
          </div>
        );

      case 'portfolio':
        return (
          <div className="w-full h-36 rounded-xl bg-neutral-950 border border-neutral-800/90 p-3 flex flex-col justify-between overflow-hidden group-hover:border-emerald-500/40 transition-colors">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-linear-to-tr from-emerald-500 to-teal-300 flex items-center justify-center text-neutral-950 font-bold text-xs">
                &lt;/&gt;
              </div>
              <div className="space-y-1">
                <div className="w-20 h-2 rounded bg-neutral-700"></div>
                <div className="w-12 h-1.5 rounded bg-emerald-500/50"></div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="h-10 rounded-lg bg-neutral-900 border border-neutral-800"></div>
              <div className="h-10 rounded-lg bg-neutral-900 border border-neutral-800"></div>
            </div>
            <div className="mx-auto w-24 h-2.5 rounded-full bg-neutral-900 border border-emerald-500/30 flex items-center justify-around px-2">
              <span className="w-1 h-1 rounded-full bg-emerald-400"></span>
              <span className="w-1 h-1 rounded-full bg-neutral-600"></span>
              <span className="w-1 h-1 rounded-full bg-neutral-600"></span>
            </div>
          </div>
        );

      case 'addon':
        return (
          <div className="w-full h-36 rounded-xl bg-neutral-950 border border-neutral-800/90 p-3 flex flex-col justify-between font-mono overflow-hidden group-hover:border-emerald-500/40 transition-colors">
            <div className="flex items-center justify-between border-b border-neutral-800/80 pb-1.5">
              <span className="text-[10px] text-emerald-400">manifest.json</span>
              <span className="px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[9px]">ACTIVE</span>
            </div>
            <div className="space-y-1 text-[10px] text-neutral-400">
              <div><span className="text-purple-400">"ext"</span>: <span className="text-amber-300">"v3.0"</span>,</div>
              <div><span className="text-purple-400">"mode"</span>: <span className="text-emerald-400">"injected"</span></div>
            </div>
            <div className="flex items-center justify-between pt-1">
              <span className="text-[9px] text-neutral-500">Chrome / CLI Ready</span>
              <div className="w-7 h-3.5 rounded-full bg-emerald-500 p-0.5 flex justify-end">
                <span className="w-2.5 h-2.5 rounded-full bg-neutral-950"></span>
              </div>
            </div>
          </div>
        );

      default:
        return (
          <div className="w-full h-36 rounded-xl bg-neutral-950 border border-neutral-800/90 p-3 flex flex-col justify-between overflow-hidden group-hover:border-emerald-500/40 transition-colors">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-red-500/70"></span>
              <span className="w-2 h-2 rounded-full bg-amber-500/70"></span>
              <span className="w-2 h-2 rounded-full bg-emerald-500/70"></span>
            </div>
            <div className="space-y-1.5 my-auto">
              <div className="w-3/4 h-2.5 rounded bg-linear-to-r from-emerald-500/60 to-neutral-800"></div>
              <div className="w-1/2 h-2 rounded bg-neutral-800"></div>
            </div>
            <div className="flex gap-2">
              <span className="px-2.5 py-1 rounded bg-emerald-500/20 text-emerald-400 text-[9px] font-mono">UI Component</span>
              <span className="px-2.5 py-1 rounded bg-neutral-900 text-neutral-400 text-[9px] font-mono">Responsive</span>
            </div>
          </div>
        );
    }
  };

  const getCategoryCount = (cat) => {
    if (cat === 'All') return projectsData.projects.length;
    return projectsData.projects.filter((p) => p.category === cat).length;
  };

  const filteredProjects = projectsData.projects.filter((project) => {
    const matchesCategory = selectedCategory === 'All' || project.category === selectedCategory;
    const matchesSearch =
      project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.tech.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

    return (
    <section className="min-h-screen px-6 pt-16 pb-32 max-w-6xl mx-auto">
      {/* رأس القسم */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-mono text-xs uppercase tracking-widest">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
            {projectsData.subtitle}
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            {projectsData.title}
          </h2>
        </div>

        {/* شريط البحث الفوري */}
        <div className="relative w-full md:w-72">
          <FiSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-500" size={17} />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search 25 projects..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-neutral-900/90 border border-neutral-800 text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-emerald-500 transition-colors"
          />
        </div>
      </div>

      {/* أزرار التصفية مع العداد */}
      <div className="flex flex-wrap items-center gap-2.5 mb-10">
        {projectsData.categories.map((category) => {
          const isActive = selectedCategory === category;
          return (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-mono font-semibold transition-all duration-300 cursor-pointer ${
                isActive
                  ? 'bg-emerald-500 text-neutral-950 shadow-[0_0_20px_rgba(16,185,129,0.45)]'
                  : 'bg-neutral-900/80 text-neutral-400 border border-neutral-800 hover:border-emerald-500/40 hover:text-white'
              }`}
            >
              <span>{category}</span>
              <span
                className={`px-1.5 py-0.5 rounded-md text-[10px] ${
                  isActive ? 'bg-neutral-950/20 text-neutral-950' : 'bg-neutral-800 text-neutral-400'
                }`}
              >
                {getCategoryCount(category)}
              </span>
            </button>
          );
        })}
      </div>

      {/* شبكة المشاريع */}
      {filteredProjects.length > 0 ? (
        <div
          key={selectedCategory + searchQuery}
          className="animate-section grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="group rounded-3xl bg-[#0a0a0a] border border-neutral-800/90 hover:border-emerald-500/50 p-5 flex flex-col justify-between transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_15px_40px_rgba(16,185,129,0.12)]"
            >
              <div>
                {/* المجسم البرمجي بدل الصورة */}
                {renderMockup(project.mockupType)}

                {/* التصنيف ورقم المشروع */}
                <div className="flex items-center justify-between mt-4 mb-2">
                  <span className="text-[11px] font-mono text-emerald-400 uppercase tracking-wider">
                    {project.category}
                  </span>
                  <span className="text-xs font-mono text-neutral-600">
                    #{String(project.id).padStart(2, '0')}
                  </span>
                </div>

                {/* العنوان والوصف */}
                <h3 className="text-lg font-bold text-white group-hover:text-emerald-400 transition-colors">
                  {project.title}
                </h3>
                <p className="text-neutral-400 text-xs sm:text-sm mt-2 leading-relaxed">
                  {project.description}
                </p>
              </div>

              {/* التقنيات وأزرار المعاينة والكود */}
              <div className="pt-5 mt-5 border-t border-neutral-800/80 flex items-center justify-between gap-2">
                <div className="flex flex-wrap gap-1.5">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="px-2 py-0.5 rounded-md bg-neutral-900 text-neutral-300 border border-neutral-800 text-[10px] font-mono"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    title="Source Code"
                    className="p-2 rounded-lg bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-emerald-400 hover:border-emerald-500/40 transition-colors"
                  >
                    <FiGithub size={15} />
                  </a>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    title="Live Demo"
                    className="p-2 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 hover:bg-emerald-500 hover:text-neutral-950 transition-colors"
                  >
                    <FiExternalLink size={15} />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-20 rounded-3xl bg-[#0a0a0a] border border-neutral-800/80">
          <FiFolder size={36} className="mx-auto text-neutral-600 mb-3" />
          <p className="text-neutral-400 font-mono text-sm">
            No projects found matching "{searchQuery}".
          </p>
        </div>
      )}
    </section>
  );
};

export default Projects;
