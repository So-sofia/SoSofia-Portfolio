import React from 'react';
import { Code2, Compass, ExternalLink, FileText, Layers, Rocket } from 'lucide-react';
import { ExperienceItem } from '../data/portfolioData';

interface ExperienceProps {
  experiences: ExperienceItem[];
  onOpenResume: () => void;
}

const ICON_MAP = {
  rocket: Rocket,
  layers: Layers,
  code: Code2,
  compass: Compass,
};

export const Experience: React.FC<ExperienceProps> = ({ experiences, onOpenResume }) => {
  return (
    <section id="experience" className="bg-[#050505] text-white py-24 md:py-28 px-4 sm:px-6">
      <div className="max-w-[1160px] mx-auto grid lg:grid-cols-12 gap-12 lg:gap-14 items-start">
        {/* Left Sticky Column */}
        <div className="lg:col-span-5 lg:sticky lg:top-28">
          <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold leading-[1.22] tracking-tight text-white text-balance">
            看看我的
            <br />
            <span className="inline-block bg-[#5E4AF4] text-white px-4 py-1 leading-[1.15] mt-1.5">
              过往经验与项目
            </span>
          </h2>

          <p className="mt-5 text-base text-[#D4D4D8] leading-[1.7] max-w-[440px]">
            每一段工作经历背后都有真实交付并上线运行的产品项目。下方卡片不仅记录了核心职责与指标提升，也整理了可直接点击访问的真实官网发布公告与技术文档链接。
          </p>

          <button
            type="button"
            onClick={onOpenResume}
            className="mt-8 inline-flex items-center gap-2.5 bg-white text-[#0B0B0B] font-bold text-[15px] px-7 py-4 rounded-xl hover:bg-[#F7C644] transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0"
          >
            <FileText className="w-4 h-4 shrink-0" />
            <span>查看完整个人简历</span>
          </button>
        </div>

        {/* Right Experience Cards Stack */}
        <div className="lg:col-span-7 space-y-7">
          {experiences.map((exp) => {
            const IconComponent = ICON_MAP[exp.iconType] || Rocket;
            return (
              <article
                key={exp.id}
                className="bg-white text-[#0B0B0B] rounded-[24px] overflow-hidden border-[2.5px] border-white"
              >
                {/* Card Header */}
                <div className="px-7 py-5 border-b-[2px] border-[#0B0B0B]/15 flex items-center justify-between gap-4">
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                    <span className="text-sm sm:text-base font-extrabold text-[#0B0B0B] tabular-nums">
                      {exp.period}
                    </span>
                    <span aria-hidden="true" className="text-[#A1A1AA]">·</span>
                    <span className="text-sm font-bold text-[#3F3F46]">
                      {exp.company} · {exp.location}
                    </span>
                  </div>

                  <div
                    aria-hidden="true"
                    className="w-11 h-11 rounded-full border-2 border-[#0B0B0B] brutal-shadow-sm flex items-center justify-center text-white shrink-0"
                    style={{ backgroundColor: exp.badgeColor }}
                  >
                    <IconComponent className="w-5 h-5" />
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-7">
                  <h3 className="text-xl sm:text-2xl font-extrabold text-[#0B0B0B] tracking-tight">
                    {exp.role}
                  </h3>

                  <p className="mt-3 text-[15px] text-[#3F3F46] leading-[1.7]">
                    {exp.summary}
                  </p>

                  {exp.highlights.length > 0 && (
                    <ul className="mt-4 space-y-1.5 text-sm text-[#52525B]">
                      {exp.highlights.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="font-bold text-[#0B0B0B] tabular-nums">
                            0{idx + 1}.
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {/* Clickable Real Website Announcement Links */}
                  <div className="mt-6 pt-5 border-t border-[#E4E4E7]">
                    <p className="text-xs font-extrabold text-[#0B0B0B] tracking-wide mb-3">
                      关联官方公告与发布记录（点击跳转真实网页）：
                    </p>
                    <div className="space-y-2.5">
                      {exp.announcements.map((ann) => (
                        <a
                          key={ann.id}
                          href={ann.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group flex items-center justify-between gap-3 px-4 py-3 rounded-xl bg-[#F2F2EF] border-[1.5px] border-[#0B0B0B]/15 hover:border-[#0B0B0B] hover:bg-[#F7C644]/25 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4072F4]"
                        >
                          <div className="min-w-0">
                            <p className="text-sm font-bold text-[#0B0B0B] group-hover:text-[#4072F4] transition-colors truncate">
                              {ann.label}
                            </p>
                            <div className="mt-0.5 flex items-center gap-2 text-xs text-[#52525B] font-mono tabular-nums">
                              <span>{ann.source}</span>
                              <span aria-hidden="true">/</span>
                              <span>{ann.date}</span>
                            </div>
                          </div>
                          <ExternalLink className="w-4 h-4 text-[#0B0B0B] shrink-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
