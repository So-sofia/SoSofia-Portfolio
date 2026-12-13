import React from 'react';
import { FolderOpen, Mail } from 'lucide-react';
import { ProfileData } from '../data/portfolioData';
import { HeroPortraitIllustration } from './Illustrations';

interface HeroProps {
  profile: ProfileData;
  onOpenContact: () => void;
}

export const Hero: React.FC<HeroProps> = ({ profile, onOpenContact }) => {
  return (
    <section id="home" className="pt-10 pb-20 md:pt-16 md:pb-24 px-4 sm:px-6">
      <div className="max-w-[1160px] mx-auto grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left Copy */}
        <div className="lg:col-span-7">
          <h1 className="text-[2.35rem] sm:text-[3.25rem] lg:text-[3.8rem] font-extrabold leading-[1.22] tracking-tight text-[#0B0B0B] text-balance">
            我是{' '}
            <span className="inline-block bg-[#F66C78] text-white px-3.5 py-0.5 leading-[1.12] my-1">
              {profile.name}
            </span>
            <span className="inline-block">，</span>
            <br />
            {profile.roleTitle}
          </h1>

          <p className="mt-6 text-base sm:text-[17px] text-[#3F3F46] leading-[1.7] max-w-[560px]">
            {profile.heroBio}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onOpenContact}
              className="inline-flex items-center gap-2.5 bg-[#0B0B0B] text-white font-bold text-[15px] px-7 py-4 rounded-xl hover:bg-[#4072F4] transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4072F4]"
            >
              <Mail className="w-4 h-4 shrink-0" />
              <span>联系合作</span>
            </button>

            <a
              href="#works"
              className="inline-flex items-center gap-2.5 bg-white text-[#0B0B0B] border-[2px] border-[#0B0B0B] font-bold text-[15px] px-7 py-4 rounded-xl hover:bg-[#F7C644] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4072F4]"
            >
              <FolderOpen className="w-4 h-4 shrink-0" />
              <span>查看我的作品</span>
            </a>
          </div>
        </div>

        {/* Right Vector Portrait Card */}
        <div className="lg:col-span-5">
          <div className="aspect-square max-w-[440px] w-full mx-auto rounded-[28px] border-[3px] border-[#0B0B0B] brutal-shadow-lg overflow-hidden bg-[#F7C644]">
            <img
              src={profile.avatarUrl}
              alt={`${profile.name} 的个人照片`}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
