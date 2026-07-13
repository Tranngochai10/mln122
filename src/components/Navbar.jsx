import React, { useEffect, useState } from 'react';

const CHAPTERS = [
  { id: 'chapter-1', name: 'Khởi đầu' },
  { id: 'chapter-2', name: 'Lợi ích kinh tế là gì?' },
  { id: 'chapter-3', name: 'Các chủ thể chính' },
  { id: 'chapter-4', name: 'Mạng lưới liên kết' },
  { id: 'chapter-5', name: 'Câu chuyện Grab' },
  { id: 'chapter-6', name: 'Vai trò Nhà nước' },
  { id: 'chapter-7', name: 'Kịch bản chính sách' },
  { id: 'chapter-8', name: 'Phân tích số liệu' },
  { id: 'chapter-9', name: 'Tình huống thực tiễn' },
  { id: 'chapter-10', name: 'Thông điệp cuối' }
];

export default function Navbar() {
  const [activeChapter, setActiveChapter] = useState('chapter-1');
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + window.innerHeight / 3;
      const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(scrollableHeight > 0 ? Math.min(100, (window.scrollY / scrollableHeight) * 100) : 0);

      for (const chapter of CHAPTERS) {
        const element = document.getElementById(chapter.id);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveChapter(chapter.id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initialize active chapter
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Floating indicators on the right */}
      <nav className="fixed right-5 2xl:right-8 top-1/2 -translate-y-1/2 z-40 hidden xl:flex flex-col gap-2 p-2.5 rounded-full bg-slate-950/45 border border-white/8 backdrop-blur-xl shadow-2xl">
        {CHAPTERS.map((ch) => {
          const isActive = activeChapter === ch.id;
          return (
            <button
              key={ch.id}
              onClick={() => scrollTo(ch.id)}
              className="group flex items-center justify-end gap-3 cursor-pointer relative"
              aria-label={ch.name}
            >
              {/* Tooltip */}
              <span className="absolute right-8 whitespace-nowrap text-[11px] font-semibold px-3 py-2 rounded-lg bg-slate-950/95 border border-white/10 text-slate-100 shadow-xl transition-all duration-300 opacity-0 pointer-events-none group-hover:opacity-100 translate-x-2 group-hover:translate-x-0">
                {ch.name}
              </span>
              
              {/* Circle dot */}
              <div className={`w-3 h-3 rounded-full transition-all duration-300 flex items-center justify-center ${
                isActive ? 'ring-4 ring-gold-400/15 border border-gold-300 bg-gold-400 scale-110' : 'border border-slate-500 bg-slate-800 group-hover:border-gold-400 group-hover:bg-gold-400/30'
              }`}>
                {isActive && (
                  <div className="w-1 h-1 rounded-full bg-slate-950" />
                )}
              </div>
            </button>
          );
        })}
      </nav>

      {/* Top Header navbar for smaller screens */}
      <header className="fixed top-0 inset-x-0 h-[72px] bg-[#07101f]/78 backdrop-blur-2xl border-b border-white/8 z-40 flex items-center justify-between px-5 md:px-10 lg:px-14 shadow-[0_8px_35px_rgba(0,0,0,.18)]">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl border border-gold-400/35 bg-gradient-to-br from-gold-300/20 to-transparent flex items-center justify-center shadow-[inset_0_1px_0_rgba(255,255,255,.15)]">
            <span className="text-xs font-extrabold text-gold-300">M</span>
          </div>
          <span className="text-lg font-extrabold tracking-[.16em] text-gradient-gold">MLN122</span>
          <span className="hidden sm:inline text-[10px] px-2.5 py-1 rounded-full border border-white/10 bg-white/5 text-slate-400 font-semibold uppercase tracking-wider">Trình bày chuyên đề</span>
        </div>
        <div className="text-xs lg:text-sm font-medium text-slate-300 hidden md:block tracking-wide">
          Quan Hệ Lợi Ích Kinh Tế Ở Việt Nam
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-px bg-white/5 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-gold-600 via-gold-300 to-sky-400 shadow-[0_0_12px_rgba(233,185,73,.8)] transition-[width] duration-150 ease-out"
            style={{ width: `${scrollProgress}%` }}
          />
        </div>
      </header>
    </>
  );
}
