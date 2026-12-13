import React, { useState } from 'react';
import { Mail, Menu, X } from 'lucide-react';
import { BrandRingMark } from './Illustrations';

interface NavbarProps {
  brandTitle: string;
  onOpenContact: () => void;
}

const NAV_ITEMS = [
  { label: '首页', href: '#home' },
  { label: '我', href: '#about' },
  { label: '过往经验', href: '#experience' },
  { label: '我的作品', href: '#works' },
];

export const Navbar: React.FC<NavbarProps> = ({ brandTitle, onOpenContact }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 pt-4 pb-2 px-4 sm:px-6 bg-white/90 backdrop-blur-sm">
      <div className="max-w-[820px] mx-auto bg-white border-[2.5px] border-[#0B0B0B] rounded-[20px] brutal-shadow px-4 sm:px-6 py-2.5 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand */}
        <a
          href="#home"
          className="flex items-center gap-2.5 text-lg font-extrabold tracking-tight text-[#0B0B0B] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4072F4] rounded-md"
        >
          <BrandRingMark className="w-7 h-7 shrink-0" />
          <span>{brandTitle}</span>
        </a>

        {/* Zone 2: 4 Single-line Nav Links */}
        <nav aria-label="主导航" className="hidden md:flex items-center gap-7 text-[15px] font-bold text-[#0B0B0B]">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap shrink-0 py-1 hover:text-[#4072F4] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4072F4] rounded"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary Action */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenContact}
            aria-label="联系我"
            title="联系我"
            className="w-11 h-11 rounded-xl bg-[#0B0B0B] text-white flex items-center justify-center hover:bg-[#4072F4] transition-colors duration-150 cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4072F4]"
          >
            <Mail className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? '关闭菜单' : '打开菜单'}
            aria-expanded={mobileOpen}
            className="md:hidden w-11 h-11 rounded-xl border-2 border-[#0B0B0B] bg-white text-[#0B0B0B] flex items-center justify-center cursor-pointer shrink-0"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden max-w-[820px] mx-auto mt-2 bg-white border-[2.5px] border-[#0B0B0B] rounded-[18px] brutal-shadow p-4 flex flex-col gap-2">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="px-3 py-2.5 rounded-xl font-bold text-[#0B0B0B] hover:bg-[#F2F2EF] transition-colors"
            >
              {item.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
};
