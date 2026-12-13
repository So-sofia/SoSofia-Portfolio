import React from 'react';
import { FileText, SlidersHorizontal } from 'lucide-react';
import { ProfileData } from '../data/portfolioData';
import { AboutLaptopIllustration } from './Illustrations';

interface AboutProps {
  profile: ProfileData;
  onOpenResume: () => void;
  onOpenEditor: () => void;
}

export const About: React.FC<AboutProps> = ({ profile, onOpenResume, onOpenEditor }) => {
  return (
    <section id="about" className="py-20 md:py-24 px-4 sm:px-6">
      <div className="max-w-[1160px] mx-auto grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left Circular Portrait */}
        <div className="lg:col-span-5">
          <div className="aspect-square max-w-[400px] w-full mx-auto rounded-full brutal-shadow-lg overflow-hidden bg-[#F66C78]">
            <AboutLaptopIllustration />
          </div>
        </div>

        {/* Right Bio & Milestones */}
        <div className="lg:col-span-7">
          <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold leading-[1.22] tracking-tight text-[#0B0B0B] text-balance">
            {profile.aboutHeadline}
            <br />
            <span className="inline-block bg-[#4072F4] text-white px-3.5 py-0.5 leading-[1.15] mt-1">
              {profile.aboutHighlight}
            </span>
          </h2>

          <p className="mt-5 text-base sm:text-[17px] text-[#3F3F46] leading-[1.7] max-w-[560px]">
            {profile.aboutBio}
          </p>

          <div className="mt-8 space-y-6">
            <div className="flex items-start gap-4">
              <span
                aria-hidden="true"
                className="w-5 h-5 rounded-[6px] bg-[#5E4AF4] border-2 border-[#0B0B0B] shrink-0 mt-1"
              />
              <div>
                <h3 className="text-lg font-extrabold text-[#0B0B0B] tabular-nums">
                  {profile.yearsExp}
                </h3>
                <p className="mt-1 text-[15px] text-[#52525B] leading-relaxed">
                  {profile.yearsDesc}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <span
                aria-hidden="true"
                className="w-5 h-5 rounded-[6px] bg-[#F66C78] border-2 border-[#0B0B0B] shrink-0 mt-1"
              />
              <div>
                <h3 className="text-lg font-extrabold text-[#0B0B0B] tabular-nums">
                  {profile.projectsCount}
                </h3>
                <p className="mt-1 text-[15px] text-[#52525B] leading-relaxed">
                  {profile.projectsDesc}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex items-center gap-2.5 bg-[#0B0B0B] text-white font-bold text-[15px] px-7 py-4 rounded-xl hover:bg-[#5E4AF4] transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0"
            >
              <FileText className="w-4 h-4 shrink-0" />
              <span>查看完整个人简历</span>
            </button>

            <button
              type="button"
              onClick={onOpenEditor}
              className="inline-flex items-center gap-2 bg-white text-[#0B0B0B] border-2 border-[#0B0B0B] font-bold text-[14px] px-5 py-4 rounded-xl hover:bg-[#F2F2EF] transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0"
            >
              <SlidersHorizontal className="w-4 h-4 shrink-0" />
              <span>自定义资料与链接</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
