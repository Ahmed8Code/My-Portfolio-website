import React, { useState, useEffect } from 'react';
import { FaCopy, FaCheck, FaInstagram, FaDiscord, FaGithub } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import { FiFolder, FiSend, FiTerminal } from 'react-icons/fi';
import { homeData } from '../data/portfolioData';

const Home = ({ setActiveSection }) => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const currentRole = homeData.roles[roleIndex];
    const typingSpeed = isDeleting ? 45 : 95;

    const timer = setTimeout(() => {
      if (!isDeleting) {
        setText(currentRole.substring(0, text.length + 1));
        if (text === currentRole) {
          setTimeout(() => setIsDeleting(true), 1600);
        }
      } else {
        setText(currentRole.substring(0, text.length - 1));
        if (text === '') {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % homeData.roles.length);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [text, isDeleting, roleIndex]);

  const handleCopyCode = () => {
    const codeSnippet = `const developer = {\n  name: "${homeData.codeWindow.name}",\n  age: ${homeData.codeWindow.age},\n  country: "${homeData.codeWindow.country}",\n  role: "${homeData.codeWindow.role}"\n};`;
    navigator.clipboard.writeText(codeSnippet);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const renderSocialIcon = (iconName) => {
    switch (iconName) {
      case 'github': return <FaGithub size={20} />;
      case 'discord': return <FaDiscord size={20} />;
      case 'instagram': return <FaInstagram size={20} />;
      case 'twitter': return <FaXTwitter size={20} />;
      default: return null;
    }
  };

  return (
    <section className="min-h-screen flex items-center justify-center px-6 pt-10 pb-28 max-w-6xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center w-full">
        
        {/* الجهة اليسار: المحتوى */}
        <div className="lg:col-span-7 flex flex-col items-start space-y-6">
          
          {/* بادج التوفر */}
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-neutral-900/90 border border-neutral-800 shadow-inner">
            <span className="relative flex h-2.5 w-2.5">
              {homeData.isAvailable && (
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              )}
              <span className={`relative inline-flex rounded-full h-2.5 w-2.5 ${homeData.isAvailable ? 'bg-emerald-500' : 'bg-amber-500'}`}></span>
            </span>
            <span className="text-xs font-medium tracking-wide text-neutral-300">
              {homeData.isAvailable ? homeData.availableText : homeData.unavailableText}
            </span>
          </div>

          {/* اسم البراند */}
          <div className="space-y-2">
            <p className="text-sm font-mono text-emerald-400 tracking-widest uppercase">
              Welcome to my workspace
            </p>
            <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white font-mono">
              <span className="text-emerald-500">&lt;/</span>
              {homeData.brand.replace('</ ', '').replace('>', '')}
              <span className="text-emerald-500">&gt;</span>
            </h1>
          </div>

          {/* أنيميشن التيرمنال */}
          <div className="w-full max-w-lg bg-neutral-900/70 border border-neutral-800/90 rounded-xl px-4 py-3 font-mono text-sm sm:text-base flex items-center gap-2.5 shadow-lg">
            <FiTerminal className="text-emerald-500 shrink-0" size={18} />
            <span className="text-neutral-500 select-none">~$</span>
            <span className="text-emerald-400 font-semibold">{text}</span>
            <span className="inline-block w-2.5 h-5 bg-emerald-500 animate-pulse"></span>
          </div>

          {/* نبذة */}
          <p className="text-neutral-400 text-base sm:text-lg max-w-xl leading-relaxed">
            {homeData.bio}
          </p>

          {/* زرين التنقل بأنيميشن عالمي */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              onClick={() => setActiveSection('projects')}
              className="group relative overflow-hidden flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-emerald-500 text-neutral-950 font-bold text-sm sm:text-base transition-all duration-300 hover:bg-emerald-400 hover:-translate-y-1 active:scale-95 shadow-[0_0_25px_rgba(16,185,129,0.35)] hover:shadow-[0_10px_40px_rgba(16,185,129,0.65)] cursor-pointer"
            >
              <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out bg-linear-to-r from-transparent via-white/40 to-transparent skew-x-12"></span>
              <FiFolder size={18} className="relative z-10 group-hover:rotate-[-8deg] group-hover:scale-110 transition-transform duration-300" />
              <span className="relative z-10">View Projects</span>
            </button>

            <button
              onClick={() => setActiveSection('contact')}
              className="group relative overflow-hidden flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-neutral-900/90 text-white font-semibold text-sm sm:text-base border border-neutral-800 hover:border-emerald-500 transition-all duration-300 hover:-translate-y-1 active:scale-95 cursor-pointer"
            >
              <span className="absolute inset-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out bg-emerald-500/15"></span>
              <FiSend size={17} className="relative z-10 text-emerald-400 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
              <span className="relative z-10 group-hover:text-emerald-300 transition-colors">Contact Me</span>
            </button>
          </div>

          {/* أيقونات التواصل الاجتماعي */}
          <div className="flex items-center gap-3.5 pt-4">
            {homeData.socials.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noreferrer"
                aria-label={social.name}
                className="group relative p-3.5 rounded-xl bg-neutral-900/80 border border-neutral-800/90 text-neutral-400 hover:text-neutral-950 hover:bg-emerald-500 hover:border-emerald-400 hover:-translate-y-1.5 hover:rotate-3 active:scale-90 transition-all duration-300 shadow-lg hover:shadow-[0_8px_25px_rgba(16,185,129,0.45)]"
              >
                <span className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-md bg-neutral-800 text-emerald-400 border border-emerald-500/30 text-[11px] font-mono opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200 whitespace-nowrap shadow-xl">
                  {social.name}
                </span>
                <span className="block transition-transform duration-300 group-hover:scale-110">
                  {renderSocialIcon(social.icon)}
                </span>
              </a>
            ))}
          </div>

        </div>



                            {/* الجهة اليمين: شاشة الأكواد */}
        <div className="lg:col-span-5 relative">
          <div className="absolute -inset-1 bg-linear-to-r from-emerald-500/20 to-teal-500/10 rounded-2xl blur-2xl opacity-60 pointer-events-none"></div>

          <div className="relative rounded-2xl bg-[#0b0b0b] border border-neutral-800/90 shadow-2xl overflow-hidden font-mono text-sm">
            {/* شريط نافذة الكود العلوي */}
            <div className="flex items-center justify-between px-4 py-3 bg-neutral-900/90 border-b border-neutral-800">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-red-500/80"></span>
                <span className="w-3 h-3 rounded-full bg-amber-500/80"></span>
                <span className="w-3 h-3 rounded-full bg-emerald-500/80"></span>
                <span className="ml-2 text-xs text-neutral-400">
                  {homeData.codeWindow.fileName}
                </span>
              </div>

              <button
                onClick={handleCopyCode}
                title="Copy code"
                className="flex items-center gap-1.5 text-xs text-neutral-400 hover:text-emerald-400 transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <FaCheck className="text-emerald-400" />
                    <span className="text-emerald-400">Copied</span>
                  </>
                ) : (
                  <>
                    <FaCopy />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            {/* محتوى الكود */}
            <div className="p-5 sm:p-6 space-y-2 leading-relaxed overflow-x-auto">
              <div>
                <span className="text-purple-400">const</span>{' '}
                <span className="text-emerald-400">developer</span>{' '}
                <span className="text-neutral-400">=</span>{' '}
                <span className="text-neutral-300">{'{'}</span>
              </div>

              <div className="pl-5">
                <span className="text-neutral-400">name:</span>{' '}
                <span className="text-amber-300">"{homeData.codeWindow.name}"</span>
                <span className="text-neutral-500">,</span>
              </div>

              <div className="pl-5">
                <span className="text-neutral-400">age:</span>{' '}
                <span className="text-emerald-400">{homeData.codeWindow.age}</span>
                <span className="text-neutral-500">,</span>
              </div>

              <div className="pl-5">
                <span className="text-neutral-400">country:</span>{' '}
                <span className="text-amber-300">"{homeData.codeWindow.country}"</span>
                <span className="text-neutral-500">,</span>
              </div>

              <div className="pl-5">
                <span className="text-neutral-400">role:</span>{' '}
                <span className="text-amber-300">"{homeData.codeWindow.role}"</span>
                <span className="text-neutral-500">,</span>
              </div>

              <div className="pl-5">
                <span className="text-neutral-400">status:</span>{' '}
                <span className="text-emerald-300">"{homeData.codeWindow.status}"</span>
              </div>

              <div>
                <span className="text-neutral-300">{'}'}</span>
                <span className="text-neutral-500">;</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Home;
