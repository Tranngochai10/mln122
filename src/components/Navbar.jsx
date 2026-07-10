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
  { id: 'chapter-9', name: 'Trắc nghiệm nhanh' },
  { id: 'chapter-10', name: 'Thông điệp cuối' }
];

export default function Navbar() {
  const [activeChapter, setActiveChapter] = useState('chapter-1');

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + window.innerHeight / 3;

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
      <nav className="fixed right-6 top-1/2 -translate-y-1/2 z-40 hidden xl:flex flex-col gap-3">
        {CHAPTERS.map((ch) => {
          const isActive = activeChapter === ch.id;
          return (
            <button
              key={ch.id}
              onClick={() => scrollTo(ch.id)}
              className="group flex items-center justify-end gap-3 cursor-pointer"
            >
              {/* Tooltip */}
              <span className={`text-xs font-medium px-2 py-1 rounded bg-slate-900/90 border border-white/10 text-slate-200 transition-all duration-300 opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0`}>
                {ch.name}
              </span>
              
              {/* Circle dot */}
              <div className={`w-3.5 h-3.5 rounded-full transition-all duration-300 flex items-center justify-center ${
                isActive ? 'border-2 border-gold-500 bg-white' : 'border border-slate-300 bg-slate-100 group-hover:border-gold-400 group-hover:bg-white'
              }`}>
                {isActive && (
                  <div className="w-1.5 h-1.5 rounded-full bg-gold-500 animate-pulse" />
                )}
              </div>
            </button>
          );
        })}
      </nav>

      {/* Top Header navbar for smaller screens */}
      <header className="fixed top-0 inset-x-0 h-16 bg-white/75 backdrop-blur-md border-b border-slate-900/10 z-40 flex items-center justify-between px-6 md:px-12">
        <div className="flex items-center gap-2">
          <span className="text-xl font-bold tracking-wider text-gradient-gold">MLN122</span>
          <span className="text-xs px-2 py-0.5 rounded border border-slate-900/10 bg-slate-900/5 text-slate-600 font-semibold">Trình bày chuyên đề</span>
        </div>
        <div className="text-sm font-medium text-slate-800 hidden md:block">
          Quan Hệ Lợi Ích Kinh Tế Ở Việt Nam
        </div>
      </header>
    </>
  );
}
