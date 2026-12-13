import React, { useState } from 'react';
import { Check, Mail, MessageSquare } from 'lucide-react';
import { ProfileData } from '../data/portfolioData';
import { BrandRingMark, NewsletterEnvelopeIllustration } from './Illustrations';

interface FooterProps {
  profile: ProfileData;
  onOpenResume: () => void;
  onOpenContact: () => void;
}

export const Footer: React.FC<FooterProps> = ({ profile, onOpenResume, onOpenContact }) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="bg-[#050505] text-white pt-10 pb-12 px-4 sm:px-6 border-t border-white/10">
      <div className="max-w-[1160px] mx-auto">
        {/* Newsletter Card matching Screenshot 7 */}
        <div className="flex flex-col md:flex-row items-center gap-6">
          <div className="w-20 h-20 rounded-full bg-[#4072F4] border-[2.5px] border-white flex items-center justify-center shrink-0">
            <NewsletterEnvelopeIllustration className="w-12 h-12" />
          </div>

          <div className="flex-1 w-full bg-white text-[#0B0B0B] rounded-[24px] p-5 sm:p-7 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-5">
            <div>
              <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight">
                订阅我的设计周刊与项目动态
              </h3>
              <p className="mt-1 text-sm text-[#52525B]">
                不定期分享产品复盘、开源工具更新与自媒体长文精华。
              </p>
            </div>

            {subscribed ? (
              <div className="inline-flex items-center gap-2 bg-[#F7C644] text-[#0B0B0B] border-2 border-[#0B0B0B] font-bold text-sm px-5 py-3.5 rounded-xl">
                <Check className="w-4 h-4 shrink-0" />
                <span>已加入订阅列表，感谢关注！</span>
              </div>
            ) : (
              <form
                onSubmit={handleSubscribe}
                className="w-full lg:w-[430px] border-[2px] border-[#0B0B0B] rounded-xl p-1.5 flex items-center gap-2 bg-white"
              >
                <label htmlFor="newsletter-email" className="sr-only">
                  输入你的邮箱地址
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="输入你的邮箱地址..."
                  className="flex-1 min-w-0 px-3 py-2 text-sm text-[#0B0B0B] placeholder:text-[#71717A] bg-transparent focus:outline-none"
                />
                <button
                  type="submit"
                  className="bg-[#0B0B0B] text-white font-bold text-sm px-5 py-2.5 rounded-lg hover:bg-[#4072F4] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  订阅
                </button>
              </form>
            )}
          </div>
        </div>

        {/* 4-Column Footer Directory */}
        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Col 1: Brand + Social Circles */}
          <div>
            <a href="#home" className="inline-flex items-center gap-2.5 text-lg font-extrabold text-white">
              <span className="w-8 h-8 rounded-full bg-[#F7C644] flex items-center justify-center">
                <BrandRingMark className="w-5 h-5" />
              </span>
              <span>
                {profile.name} · {profile.brandTitle}
              </span>
            </a>
            <p className="mt-4 text-sm text-[#A1A1AA] leading-relaxed">
              {profile.roleTitle}。专注有温度的数字产品与独立内容创作。
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              {profile.socialChannels.map((ch) => (
                <a
                  key={ch.id}
                  href={ch.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={`${ch.name} (${ch.handle})`}
                  aria-label={ch.name}
                  className="w-9 h-9 rounded-full flex items-center justify-center text-white text-xs font-extrabold hover:scale-110 transition-transform"
                  style={{ backgroundColor: ch.color }}
                >
                  {ch.name.slice(0, 1)}
                </a>
              ))}
            </div>
          </div>

          {/* Col 2: Navigation */}
          <div>
            <h4 className="text-sm font-extrabold text-white mb-4">网站导航</h4>
            <ul className="space-y-2.5 text-sm text-[#A1A1AA]">
              <li>
                <a href="#home" className="hover:text-white transition-colors">
                  首页概览
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-white transition-colors">
                  关于我
                </a>
              </li>
              <li>
                <a href="#experience" className="hover:text-white transition-colors">
                  过往经验与项目
                </a>
              </li>
              <li>
                <a href="#works" className="hover:text-white transition-colors">
                  我的作品与自媒体
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenResume}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  完整个人简历
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Direct Official Announcements */}
          <div>
            <h4 className="text-sm font-extrabold text-white mb-4">精选官网公告</h4>
            <ul className="space-y-2.5 text-sm text-[#A1A1AA]">
              <li>
                <a
                  href="https://react.dev/blog/2024/12/05/react-19"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  React 19 正式发布公告
                </a>
              </li>
              <li>
                <a
                  href="https://vite.dev/blog/announcing-vite6"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  Vite 6.0 官方发布公告
                </a>
              </li>
              <li>
                <a
                  href="https://www.figma.com/blog/config-2024-recap/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  Figma Config 产品更新公告
                </a>
              </li>
              <li>
                <a
                  href="https://nextjs.org/blog/next-15"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  Next.js 15 官方发布公告
                </a>
              </li>
              <li>
                <a
                  href="https://ant.design/docs/blog/ant-design-5-cn"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  Ant Design 5.0 发布公告
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Contact */}
          <div>
            <h4 className="text-sm font-extrabold text-white mb-4">联系方式</h4>
            <ul className="space-y-3 text-sm text-[#A1A1AA]">
              <li>
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-2 hover:text-white transition-colors break-all"
                >
                  <Mail className="w-4 h-4 shrink-0" />
                  <span>{profile.email}</span>
                </a>
              </li>
              <li className="inline-flex items-center gap-2">
                <MessageSquare className="w-4 h-4 shrink-0" />
                <span>{profile.phoneOrWechat}</span>
              </li>
              <li className="pt-2">
                <button
                  type="button"
                  onClick={onOpenContact}
                  className="inline-flex items-center gap-2 bg-white text-[#0B0B0B] font-bold text-xs px-4 py-2.5 rounded-lg hover:bg-[#F7C644] transition-colors cursor-pointer"
                >
                  发送合作意向
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 text-center text-xs text-[#71717A]">
          © {new Date().getFullYear()} {profile.name} ({profile.brandTitle}) · 个人简历与作品集网站
        </div>
      </div>
    </footer>
  );
};
