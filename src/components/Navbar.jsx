import React from 'react';
import { FiHome, FiUser, FiLayers, FiCode, FiFolder, FiFileText, FiMail } from 'react-icons/fi';

const Navbar = ({ activeSection, setActiveSection }) => {
  const navItems = [
    { id: 'home', icon: FiHome, label: 'Home' },
    { id: 'about', icon: FiUser, label: 'About' },
    { id: 'services', icon: FiLayers, label: 'Services' },
    { id: 'skills', icon: FiCode, label: 'Skills' },
    { id: 'projects', icon: FiFolder, label: 'Projects' },
    { id: 'blog', icon: FiFileText, label: 'Blog' },
    { id: 'contact', icon: FiMail, label: 'Contact' },
  ];

  return (
    <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
      <div className="flex items-center gap-1.5 sm:gap-2.5 px-3.5 py-2.5 rounded-full bg-neutral-900/50 backdrop-blur-xl border border-emerald-500/20 shadow-[0_8px_32px_rgba(0,0,0,0.8)]">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeSection === item.id;

          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={() => setActiveSection(item.id)}
              aria-label={item.label}
              title={item.label}
              className={`p-2.5 sm:p-3 rounded-full transition-all duration-300 flex items-center justify-center ${
                isActive
                  ? 'bg-emerald-500 text-slate-950 shadow-[0_0_20px_rgba(16,185,129,0.6)] scale-105'
                  : 'text-slate-400 hover:text-emerald-400 hover:bg-emerald-500/10'
              }`}
            >
              <Icon size={20} />
            </a>
          );
        })}
      </div>
    </nav>
  );
};

export default Navbar;
