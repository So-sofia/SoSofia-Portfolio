import React from 'react';
import { Mail } from 'lucide-react';
import { ServiceItem } from '../data/portfolioData';
import { NewsletterEnvelopeIllustration, ServiceIllustration } from './Illustrations';

interface ServicesProps {
  services: ServiceItem[];
  onOpenContact: () => void;
}

export const Services: React.FC<ServicesProps> = ({ services, onOpenContact }) => {
  return (
    <section className="py-20 md:py-24 px-4 sm:px-6">
      <div className="max-w-[1160px] mx-auto">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight text-[#0B0B0B] leading-tight text-balance">
            我擅长的{' '}
            <span className="inline-block bg-[#F66C78] text-white px-3.5 py-0.5 leading-[1.15]">
              专业能力
            </span>
          </h2>
          <p className="mt-4 text-base text-[#52525B] leading-relaxed">
            从产品策略梳理、体验架构设计到高质量前端工程交付，为团队与独立品牌提供端到端支持。
          </p>
        </div>

        <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-3 gap-7">
          {services.map((service) => (
            <article
              key={service.id}
              className="bg-white border-[2.5px] border-[#0B0B0B] rounded-[24px] overflow-hidden flex flex-col brutal-card-hover"
            >
              <div className="bg-[#F2F2EF] h-[230px] p-5 flex items-center justify-center border-b-[2px] border-[#0B0B0B]/10">
                <ServiceIllustration type={service.illustrationType} />
              </div>
              <div className="p-7 flex-1 flex flex-col">
                <h3 className="text-xl font-extrabold text-[#0B0B0B] tracking-tight">
                  {service.title}
                </h3>
                <p className="mt-3 text-[15px] text-[#52525B] leading-relaxed">
                  {service.description}
                </p>
              </div>
            </article>
          ))}

          {/* 6th Card: Amber CTA Card */}
          <article className="bg-[#F7C644] border-[2.5px] border-[#0B0B0B] rounded-[24px] brutal-shadow p-8 flex flex-col items-center justify-center text-center min-h-[360px]">
            <NewsletterEnvelopeIllustration className="w-16 h-16" />
            <h3 className="mt-5 text-2xl font-extrabold text-[#0B0B0B] tracking-tight">
              需要定制合作？
            </h3>
            <p className="mt-3 text-[15px] text-[#0B0B0B]/85 leading-relaxed max-w-[260px]">
              无论是产品体验重构、设计系统搭建还是联名内容共创，欢迎直接与我沟通！
            </p>
            <button
              type="button"
              onClick={onOpenContact}
              className="mt-6 inline-flex items-center gap-2.5 bg-[#0B0B0B] text-white font-bold text-[15px] px-7 py-3.5 rounded-xl hover:bg-white hover:text-[#0B0B0B] border-2 border-[#0B0B0B] transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0"
            >
              <Mail className="w-4 h-4 shrink-0" />
              <span>立即联系我</span>
            </button>
          </article>
        </div>
      </div>
    </section>
  );
};
