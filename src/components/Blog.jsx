import React, { useState } from 'react';
import { FiClock, FiCalendar, FiArrowUpRight, FiX, FiBookOpen } from 'react-icons/fi';
import { blogData } from '../data/portfolioData';

const Blog = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activePost, setActivePost] = useState(null);

  const filteredPosts =
    selectedCategory === 'All'
      ? blogData.posts
      : blogData.posts.filter((post) => post.category === selectedCategory);

  return (
    <section className="min-h-screen px-6 pt-16 pb-32 max-w-6xl mx-auto">
      {/* رأس القسم */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-mono text-xs uppercase tracking-widest">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
            {blogData.subtitle}
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            {blogData.title}
          </h2>
        </div>

        <p className="text-neutral-400 max-w-md text-sm sm:text-base leading-relaxed">
          {blogData.description}
        </p>
      </div>

      {/* أزرار تصفية المواضيع */}
      <div className="flex flex-wrap items-center gap-2.5 mb-10">
        {blogData.categories.map((category) => {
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

      {/* شبكة المقالات */}
      <div
        key={selectedCategory}
        className="animate-section grid grid-cols-1 md:grid-cols-2 gap-6"
      >
        {filteredPosts.map((post) => (
          <article
            key={post.id}
            onClick={() => setActivePost(post)}
            className="group relative overflow-hidden rounded-3xl bg-[#0a0a0a] border border-neutral-800/90 hover:border-emerald-500/50 p-7 sm:p-8 flex flex-col justify-between transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_15px_40px_rgba(16,185,129,0.12)] cursor-pointer"
          >
            {/* شريط إيميرولد علوي عند الهوفر */}
            <span className="absolute top-0 left-0 w-0 h-1 bg-linear-to-r from-emerald-500 to-teal-300 group-hover:w-full transition-all duration-500"></span>

            <div>
              {/* التصنيف والتاريخ ووقت القراءة */}
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-neutral-500 mb-4">
                <span className="px-2.5 py-1 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  {post.category}
                </span>

                <div className="flex items-center gap-3">
                  <span className="flex items-center gap-1">
                    <FiCalendar size={12} />
                    {post.date}
                  </span>
                  <span className="flex items-center gap-1 text-neutral-400">
                    <FiClock size={12} />
                    {post.readTime}
                  </span>
                </div>
              </div>

              {/* عنوان المقالة وملخصها */}
              <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-emerald-400 transition-colors leading-snug mb-3">
                {post.title}
              </h3>
              <p className="text-neutral-400 text-sm leading-relaxed">
                {post.summary}
              </p>
            </div>

            {/* التاقات وزر القراءة */}
            <div className="pt-6 mt-6 border-t border-neutral-800/80 flex items-center justify-between gap-3">
              <div className="flex flex-wrap gap-1.5">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-0.5 rounded-md bg-neutral-900 border border-neutral-800 text-[11px] font-mono text-neutral-400"
                  >
                    #{tag}
                  </span>
                ))}
              </div>

              <span className="inline-flex items-center gap-1 text-xs font-mono font-semibold text-emerald-400 group-hover:translate-x-1 transition-transform shrink-0">
                Read <FiArrowUpRight size={15} />
              </span>
            </div>
          </article>
        ))}
      </div>

      {/* نافذة القراءة التفاعلية (Reader Modal) */}
      {activePost && (
        <div
          onClick={() => setActivePost(null)}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="animate-section relative w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-3xl bg-[#0c0c0c] border border-emerald-500/30 p-6 sm:p-9 shadow-[0_0_60px_rgba(16,185,129,0.2)]"
          >
            {/* زر الإغلاق */}
            <button
              onClick={() => setActivePost(null)}
              aria-label="Close article"
              className="absolute top-5 right-5 p-2.5 rounded-full bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-emerald-400 hover:border-emerald-500/50 transition-colors cursor-pointer"
            >
              <FiX size={18} />
            </button>

            <div className="flex items-center gap-3 text-xs font-mono text-emerald-400 mb-3">
              <FiBookOpen size={15} />
              <span>{activePost.category}</span>
              <span className="text-neutral-600">•</span>
              <span className="text-neutral-400">{activePost.readTime}</span>
            </div>

            <h3 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight mb-6 pr-8">
              {activePost.title}
            </h3>

            <div className="space-y-4 text-neutral-300 text-sm sm:text-base leading-relaxed">
              {activePost.content.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 pt-5 border-t border-neutral-800 flex items-center justify-between">
              <span className="text-xs font-mono text-neutral-500">
                Published on {activePost.date}
              </span>
              <button
                onClick={() => setActivePost(null)}
                className="px-5 py-2 rounded-xl bg-emerald-500 text-neutral-950 font-bold text-xs sm:text-sm hover:bg-emerald-400 transition-colors cursor-pointer"
              >
                Done Reading
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Blog;
