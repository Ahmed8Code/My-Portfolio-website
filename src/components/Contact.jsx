import { useState } from 'react';
import { FiMail, FiMapPin, FiSend, FiCheck, FiCopy, FiCheckCircle } from 'react-icons/fi';
import { FaDiscord } from 'react-icons/fa';
import { contactData } from '../data/portfolioData';

const Contact = () => {
  const [selectedType, setSelectedType] = useState(contactData.projectTypes[0]);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [copiedItem, setCopiedItem] = useState(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleCopy = (text, label) => {
    navigator.clipboard.writeText(text);
    setCopiedItem(label);
    setTimeout(() => setCopiedItem(null), 2000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', email: '', message: '' });
    }, 3500);
  };

  return (
    <section className="min-h-screen px-6 pt-16 pb-32 max-w-6xl mx-auto flex flex-col justify-center">
      {/* رأس القسم */}
      <div className="mb-12 space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-mono text-xs uppercase tracking-widest">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
          {contactData.subtitle}
        </div>
        <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          {contactData.title}
        </h2>
        <p className="text-neutral-400 max-w-xl text-sm sm:text-base leading-relaxed">
          {contactData.description}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* الجهة اليسار: كروت التواصل المباشر مع النسخ الفوري */}
        <div className="lg:col-span-5 space-y-4">
          {/* كرت الإيميل */}
          <div
            onClick={() => handleCopy(contactData.email, 'email')}
            className="group p-5 rounded-3xl bg-[#0a0a0a] border border-neutral-800/90 hover:border-emerald-500/50 transition-all duration-300 flex items-center justify-between cursor-pointer hover:-translate-y-1"
          >
            <div className="flex items-center gap-4">
              <div className="p-3.5 rounded-2xl bg-neutral-900 border border-neutral-800 text-emerald-400 group-hover:bg-emerald-500 group-hover:text-neutral-950 transition-colors">
                <FiMail size={22} />
              </div>
              <div>
                <p className="text-xs font-mono text-neutral-500">Email Address</p>
                <p className="text-sm sm:text-base font-bold text-white mt-0.5">{contactData.email}</p>
              </div>
            </div>

            <span className="p-2.5 rounded-xl bg-neutral-900 text-neutral-400 group-hover:text-emerald-400 transition-colors">
              {copiedItem === 'email' ? <FiCheck className="text-emerald-400" size={18} /> : <FiCopy size={18} />}
            </span>
          </div>

          {/* كرت الديسكورد */}
          <div
            onClick={() => handleCopy(contactData.discord, 'discord')}
            className="group p-5 rounded-3xl bg-[#0a0a0a] border border-neutral-800/90 hover:border-emerald-500/50 transition-all duration-300 flex items-center justify-between cursor-pointer hover:-translate-y-1"
          >
            <div className="flex items-center gap-4">
              <div className="p-3.5 rounded-2xl bg-neutral-900 border border-neutral-800 text-emerald-400 group-hover:bg-emerald-500 group-hover:text-neutral-950 transition-colors">
                <FaDiscord size={22} />
              </div>
              <div>
                <p className="text-xs font-mono text-neutral-500">Discord Handle</p>
                <p className="text-sm sm:text-base font-bold text-white mt-0.5">{contactData.discord}</p>
              </div>
            </div>

            <span className="p-2.5 rounded-xl bg-neutral-900 text-neutral-400 group-hover:text-emerald-400 transition-colors">
              {copiedItem === 'discord' ? <FiCheck className="text-emerald-400" size={18} /> : <FiCopy size={18} />}
            </span>
          </div>

          {/* كرت الموقع */}
          <div className="p-5 rounded-3xl bg-[#0a0a0a] border border-neutral-800/90 flex items-center gap-4">
            <div className="p-3.5 rounded-2xl bg-neutral-900 border border-neutral-800 text-emerald-400">
              <FiMapPin size={22} />
            </div>
            <div>
              <p className="text-xs font-mono text-neutral-500">Location</p>
              <p className="text-sm sm:text-base font-bold text-white mt-0.5">{contactData.location}</p>
            </div>
          </div>
        </div>

        {/* الجهة اليمين: نموذج الإرسال التفاعلي */}
        <div className="lg:col-span-7 rounded-3xl bg-[#0a0a0a] border border-neutral-800/90 p-7 sm:p-9 relative overflow-hidden">
          {isSubmitted ? (
            <div className="animate-section py-16 text-center space-y-4">
              <div className="w-16 h-16 mx-auto rounded-full bg-emerald-500/15 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
                <FiCheckCircle size={32} />
              </div>
              <h3 className="text-2xl font-bold text-white">Message Sent Successfully!</h3>
              <p className="text-neutral-400 text-sm max-w-md mx-auto">
                Thanks for reaching out, <span className="text-emerald-400 font-semibold">{formData.name}</span>. I'll get back to you shortly regarding your <span className="text-white">{selectedType}</span> inquiry.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* اختيار نوع الخدمة */}
              <div className="space-y-2.5">
                <label className="block text-xs font-mono text-neutral-400 uppercase tracking-wider">
                  What are we building?
                </label>
                <div className="flex flex-wrap gap-2">
                  {contactData.projectTypes.map((type) => {
                    const isSelected = selectedType === type;
                    return (
                      <button
                        type="button"
                        key={type}
                        onClick={() => setSelectedType(type)}
                        className={`px-3.5 py-2 rounded-xl text-xs font-mono font-semibold transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-emerald-500 text-neutral-950 shadow-[0_0_15px_rgba(16,185,129,0.4)]'
                            : 'bg-neutral-900 text-neutral-400 border border-neutral-800 hover:border-emerald-500/40 hover:text-white'
                        }`}
                      >
                        {type}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* الاسم والإيميل */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="block text-xs font-mono text-neutral-400">Your Name</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="John Doe"
                    className="w-full px-4 py-3 rounded-xl bg-neutral-900/90 border border-neutral-800 text-sm text-white placeholder-neutral-600 focus:outline-none focus:border-emerald-500 transition-colors"
                  />
                </div>

                <div className="space-y-2">
                  <label className="block text-xs font-mono text-neutral-400">Your Email</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="john@example.com"
                    className="w-full px-4 py-3 rounded-xl bg-neutral-900/90 border border-neutral-800 text-sm text-white placeholder-neutral-600 focus:outline-none focus:border-emerald-500 transition-colors"
                  />
                </div>
              </div>

              {/* نص الرسالة */}
              <div className="space-y-2">
                <label className="block text-xs font-mono text-neutral-400">Project Details</label>
                <textarea
                  rows="4"
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell me about your project, timeline, and goals..."
                  className="w-full px-4 py-3 rounded-xl bg-neutral-900/90 border border-neutral-800 text-sm text-white placeholder-neutral-600 focus:outline-none focus:border-emerald-500 transition-colors resize-none"
                ></textarea>
              </div>

              {/* زر الإرسال بأنيميشن الشيمر */}
              <button
                type="submit"
                className="group relative overflow-hidden w-full flex items-center justify-center gap-2.5 py-4 rounded-xl bg-emerald-500 text-neutral-950 font-bold text-sm sm:text-base hover:bg-emerald-400 transition-all duration-300 shadow-[0_0_25px_rgba(16,185,129,0.35)] hover:shadow-[0_10px_40px_rgba(16,185,129,0.6)] cursor-pointer"
              >
                <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-linear-to-r from-transparent via-white/40 to-transparent skew-x-12"></span>
                <FiSend size={18} className="relative z-10" />
                <span className="relative z-10">Send Message</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
export default Contact;