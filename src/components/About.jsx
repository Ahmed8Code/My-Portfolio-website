import React, { useState } from 'react';
import { FiUser, FiCompass, FiTerminal, FiCheckCircle, FiMapPin, FiArrowRight } from 'react-icons/fi';
import { aboutData } from '../data/portfolioData';

const About = ({ setActiveSection }) => {
    const [activeTab, setActiveTab] = useState('story');

    const tabIcons = {
        story: <FiUser size={16} />,
        approach: <FiCompass size={16} />,
        setup: <FiTerminal size={16} />,
    };

    return (
        <section className="min-h-screen px-6 pt-16 pb-32 max-w-6xl mx-auto flex flex-col justify-center">
            {/* رأس القسم */}
            <div className="mb-12 space-y-3">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-mono text-xs uppercase tracking-widest">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
                    {aboutData.subtitle}
                </div>
                <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
                    {aboutData.title}
                </h2>
            </div>

            {/* شبكة Bento خارج الصندوق */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

                {/* الكرت الرئيسي الكبير (يسار): التبويبات التفاعلية */}
                <div className="lg:col-span-8 rounded-3xl bg-[#0a0a0a] border border-neutral-800/90 p-7 sm:p-9 flex flex-col justify-between relative overflow-hidden">
                    <div className="pointer-events-none absolute -top-20 -left-20 w-56 h-56 rounded-full bg-emerald-500/10 blur-3xl"></div>

                    <div className="relative z-10 space-y-6">
                        <h3 className="text-xl sm:text-2xl font-bold text-white leading-snug">
                            {aboutData.headline}
                        </h3>

                        {/* أزرار التبويبات (Story / Mindset / Gear) */}
                        <div className="flex flex-wrap gap-2 p-1.5 rounded-2xl bg-neutral-900/90 border border-neutral-800 w-fit">
                            {Object.keys(aboutData.tabs).map((key) => {
                                const isSelected = activeTab === key;
                                return (
                                    <button
                                        key={key}
                                        onClick={() => setActiveTab(key)}
                                        className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-300 cursor-pointer ${isSelected
                                                ? 'bg-emerald-500 text-neutral-950 shadow-[0_0_20px_rgba(16,185,129,0.4)]'
                                                : 'text-neutral-400 hover:text-white'
                                            }`}
                                    >
                                        {tabIcons[key]}
                                        <span>{aboutData.tabs[key].label}</span>
                                    </button>
                                );
                            })}
                        </div>

                        {/* محتوى التبويب المختار بأنيميشن ناعم */}
                        <div key={activeTab} className="animate-section min-h-25 pt-2">
                            <p className="text-neutral-300 text-base sm:text-lg leading-relaxed">
                                {aboutData.tabs[activeTab].content}
                            </p>
                        </div>
                    </div>

                    {/* نقاط التميز السفلية */}
                    <div className="relative z-10 grid grid-cols-1 sm:grid-cols-3 gap-3 pt-8 mt-8 border-t border-neutral-800/80">
                        {aboutData.highlights.map((item, idx) => (
                            <div key={idx} className="flex items-center gap-2.5 text-xs sm:text-sm text-neutral-300">
                                <FiCheckCircle className="text-emerald-400 shrink-0" size={16} />
                                <span>{item}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* العمود اليمين: بطاقة الموقع + الإحصائيات */}
                <div className="lg:col-span-4 flex flex-col gap-6">

                    {/* كرت الموقع الجغرافي التفاعلي */}
                    <div className="group rounded-3xl bg-linear-to-br from-neutral-900 to-[#0a0a0a] border border-neutral-800/90 hover:border-emerald-500/40 p-7 transition-all duration-300 relative overflow-hidden">
                        <div className="flex items-center justify-between mb-4">
                            <span className="p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
                                <FiMapPin size={22} />
                            </span>
                            <span className="px-3 py-1 rounded-full bg-neutral-900 border border-neutral-800 text-[11px] font-mono text-emerald-400">
                                GMT +3
                            </span>
                        </div>
                        <p className="text-xs font-mono text-neutral-500 uppercase">Based In</p>
                        <h4 className="text-xl font-bold text-white mt-1">Saudi Arabia 🇸🇦</h4>
                        <p className="text-neutral-400 text-xs mt-2">
                            Working globally with clients & teams remotely.
                        </p>
                    </div>

                    {/* كرت الإحصائيات */}
                    <div className="rounded-3xl bg-[#0a0a0a] border border-neutral-800/90 p-7 flex-1 flex flex-col justify-between">
                        <div className="grid grid-cols-3 gap-3 text-center">
                            {aboutData.stats.map((stat, idx) => (
                                <div
                                    key={idx}
                                    className="p-3 rounded-2xl bg-neutral-900/70 border border-neutral-800/80 hover:border-emerald-500/40 transition-colors"
                                >
                                    <div className="text-2xl sm:text-3xl font-extrabold text-emerald-400 font-mono">
                                        {stat.number}
                                    </div>
                                    <div className="text-[11px] text-neutral-400 mt-1">{stat.label}</div>
                                </div>
                            ))}
                        </div>

                        <button
                            onClick={() => setActiveSection('skills')}
                            className="group mt-6 w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-neutral-900 hover:bg-emerald-500 text-white hover:text-neutral-950 font-semibold text-sm border border-neutral-800 hover:border-emerald-400 transition-all duration-300 cursor-pointer"
                        >
                            <span>Explore My Tech Stack</span>
                            <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
                        </button>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default About;
