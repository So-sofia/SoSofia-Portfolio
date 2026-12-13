import React, { useState } from 'react';
import { ArrowRight, ExternalLink, Image as ImageIcon } from 'lucide-react';
import { SocialChannel, WorkItem } from '../data/portfolioData';
import { PortfolioMockupIllustration } from './Illustrations';

interface PortfolioProps {
  works: WorkItem[];
  socialChannels: SocialChannel[];
}

const CATEGORIES = ['全部', '视频创作', '图文专栏', '开源项目', '设计系统'] as const;

export const Portfolio: React.FC<PortfolioProps> = ({ works, socialChannels }) => {
  const [activeCategory, setActiveCategory] = useState<(typeof CATEGORIES)[number]>('全部');
  const [showAll, setShowAll] = useState(false);

  const filteredWorks =
    activeCategory === '全部' ? works : works.filter((w) => w.category === activeCategory);

  const visibleWorks = showAll || activeCategory !== '全部' ? filteredWorks : filteredWorks.slice(0, 2);

  return (
    <section id="works" className="py-20 md:py-24 px-4 sm:px-6">
      <div className="max-w-[1160px] mx-auto">
        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold leading-[1.22] tracking-tight text-[#0B0B0B] text-balance">
            看看我的
            <br />
            <span className="inline-block bg-[#F7C644] text-[#0B0B0B] px-4 py-0.5 leading-[1.15] mt-1">
              代表作品与自媒体
            </span>
          </h2>
          <p className="mt-4 text-base text-[#52525B] leading-relaxed">
            所有代表作品均对应真实的个人自媒体账号与开源主页，点击卡片可直接前往各平台查看完整内容。
          </p>
        </div>

        {/* Interactive Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="作品分类筛选"
          className="mt-10 flex flex-wrap items-center justify-center gap-2"
        >
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 text-sm font-bold rounded-xl border-2 transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'bg-[#0B0B0B] text-white border-[#0B0B0B]'
                    : 'bg-white text-[#0B0B0B] border-[#0B0B0B]/20 hover:border-[#0B0B0B]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Split Showcase Cards */}
        <div className="mt-10 space-y-8">
          {visibleWorks.map((work) => (
            <article
              key={work.id}
              className="bg-white border-[2.5px] border-[#0B0B0B] rounded-[26px] overflow-hidden grid md:grid-cols-12 brutal-card-hover"
            >
              {/* Left Info */}
              <div className="md:col-span-6 p-8 sm:p-11 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2.5 text-sm font-bold text-[#0B0B0B]">
                    <span
                      aria-hidden="true"
                      className="w-3.5 h-3.5 rounded-full border-2 border-[#0B0B0B] shrink-0"
                      style={{ backgroundColor: work.accentBg }}
                    />
                    <span>{work.brandName}</span>
                  </div>

                  <div className="mt-3 flex flex-wrap items-center gap-2 text-xs font-medium text-[#52525B]">
                    <span>{work.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{work.platform}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono">{work.handle}</span>
                  </div>

                  <h3 className="mt-4 text-2xl sm:text-[1.75rem] font-extrabold text-[#0B0B0B] leading-snug tracking-tight">
                    {work.title}
                  </h3>

                  <p className="mt-4 text-[15px] text-[#52525B] leading-[1.7]">
                    {work.description}
                  </p>
                </div>

                <div className="mt-8 pt-5 border-t border-[#E4E4E7] flex flex-wrap items-center justify-between gap-4">
                  <span className="text-sm font-bold text-[#0B0B0B] tabular-nums">
                    {work.metrics}
                  </span>

                  <a
                    href={work.accountUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[15px] font-extrabold text-[#0B0B0B] hover:text-[#4072F4] transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>{work.actionLabel}</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>

              {/* Right Illustration Canvas */}
              <div
                className="md:col-span-6 p-6 sm:p-10 flex items-center justify-center border-t-[2.5px] md:border-t-0 md:border-l-[2.5px] border-[#0B0B0B]"
                style={{ backgroundColor: work.accentBg }}
              >
                <PortfolioMockupIllustration type={work.illustrationType} />
              </div>
            </article>
          ))}
        </div>

        {/* Toggle More Button (matches Screenshot 6 top button) */}
        {activeCategory === '全部' && works.length > 2 && (
          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="inline-flex items-center gap-2.5 bg-[#0B0B0B] text-white font-bold text-[15px] px-7 py-4 rounded-xl hover:bg-[#4072F4] transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0"
            >
              <ImageIcon className="w-4 h-4 shrink-0" />
              <span>{showAll ? '收起部分作品展示' : `浏览全部 ${works.length} 个自媒体作品`}</span>
            </button>
          </div>
        )}

        {/* Creator Social Channels Matrix */}
        <div className="mt-16 pt-12 border-t-[2px] border-[#0B0B0B]/10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
            <div>
              <h3 className="text-2xl font-extrabold text-[#0B0B0B] tracking-tight">
                个人自媒体账号矩阵
              </h3>
              <p className="mt-1 text-sm text-[#52525B]">
                点击任意卡片直达对应平台的个人创作者主页，欢迎关注交流。
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {socialChannels.map((channel) => (
              <a
                key={channel.id}
                href={channel.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-white border-[2px] border-[#0B0B0B] rounded-[18px] p-5 flex flex-col justify-between brutal-card-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4072F4]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="w-8 h-8 rounded-lg border-2 border-[#0B0B0B] flex items-center justify-center text-white font-extrabold text-xs shrink-0"
                      style={{ backgroundColor: channel.color }}
                    >
                      {channel.name.slice(0, 1)}
                    </span>
                    <ExternalLink className="w-4 h-4 text-[#71717A] group-hover:text-[#0B0B0B] transition-colors shrink-0" />
                  </div>
                  <h4 className="mt-4 text-base font-extrabold text-[#0B0B0B] group-hover:text-[#4072F4] transition-colors">
                    {channel.name}
                  </h4>
                  <p className="mt-0.5 text-xs font-mono text-[#52525B] truncate">
                    {channel.handle}
                  </p>
                  <p className="mt-2.5 text-xs text-[#52525B] leading-relaxed">
                    {channel.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-[#E4E4E7] text-xs font-extrabold text-[#0B0B0B] tabular-nums">
                  {channel.followers}
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
