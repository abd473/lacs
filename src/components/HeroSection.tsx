import { ArrowLeft } from 'lucide-react';
import { HERO_IMAGE, IMPACT_METRICS } from '../data/lacsContent';
import { EditorialImage } from './EditorialImage';

interface HeroSectionProps {
  onExploreServices: () => void;
  onReadVision: () => void;
}

export function HeroSection({ onExploreServices, onReadVision }: HeroSectionProps) {
  return (
    <section id="top" className="border-b border-[#E2E2DA] bg-[#F9F9F7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 lg:pt-16 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Editorial Proposition Column */}
          <div className="lg:col-span-6 flex flex-col justify-between py-2">
            <div>
              <p className="text-xs sm:text-sm font-medium text-[#4A524C] mb-5">
                فلسطين · رام الله والقدس ونابلس والخليل وغزة
              </p>

              <h1
                className="font-display font-bold text-[#141815] leading-[1.22] tracking-tight mb-6"
                style={{
                  fontSize: 'clamp(2.15rem, 3.6vw, 3.35rem)',
                  textWrap: 'balance',
                }}
              >
                نبني مساراتٍ عملية لتمكين الشباب وصناعة أثرٍ مجتمعي مستدام في فلسطين
              </h1>

              <p className="text-base sm:text-lg text-[#4A524C] leading-[1.75] max-w-xl mb-8">
                تعمل مؤسسة LACS على تأهيل الكفاءات الشابة لسوق العمل الرقمي والمحلي، واحتضان
                المشاريع الريادية ذات العائد الاجتماعي، ومساندة المبادرات القاعدية في المدن
                والقرى والمخيمات الفلسطينية.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={onExploreServices}
                className="inline-flex items-center justify-center gap-2.5 min-h-[44px] px-6 py-3 text-sm sm:text-base font-medium text-white bg-[#1B4D3E] rounded-lg hover:bg-[#143B2F] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4D3E]"
              >
                <span>استكشف خدماتنا وبرامجنا</span>
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onReadVision}
                className="inline-flex items-center justify-center min-h-[44px] px-5 py-3 text-sm sm:text-base font-medium text-[#141815] border border-[#D4D4CA] bg-white rounded-lg hover:bg-[#F1F1EC] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4D3E]"
              >
                رؤيتنا المؤسسية
              </button>
            </div>
          </div>

          {/* Stretched Documentary Visual Column */}
          <div className="lg:col-span-6 flex flex-col">
            <div className="group flex-1 flex flex-col rounded-xl overflow-hidden border border-[#E2E2DA] bg-white">
              <div className="relative flex-1 min-h-[280px] lg:min-h-[400px]">
                <EditorialImage
                  src={HERO_IMAGE}
                  alt="شباب وشابات فلسطينيون يتعاونون حول طاولة عمل في مساحة تدريب حديثة في رام الله"
                  aspectClass="h-full w-full"
                  className="lg:h-full"
                  fallbackTitle="مختبر المبادرات الشبابية — فلسطين"
                />
              </div>
              <div className="px-5 py-3.5 border-t border-[#E2E2DA] bg-[#F9F9F7] flex flex-wrap items-center justify-between gap-2 text-xs text-[#4A524C]">
                <span>مختبر التصميم المجتمعي والمهارات القيادية — رام الله</span>
                <span className="font-mono tabular-nums text-[#6B736D]">2026 · LACS</span>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Operational Proof Strip */}
        <div className="mt-12 lg:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-[#E2E2DA] rounded-xl bg-white divide-y sm:divide-y-0 sm:divide-x sm:divide-x-reverse divide-[#E2E2DA]">
          {IMPACT_METRICS.map((metric) => (
            <div key={metric.unit} className="p-6 flex flex-col justify-between">
              <div className="flex items-baseline gap-2.5 mb-2">
                <span className="font-display text-3xl sm:text-4xl font-bold text-[#1B4D3E] tabular-nums">
                  {metric.value}
                </span>
                <span className="text-sm font-semibold text-[#141815]">{metric.unit}</span>
              </div>
              <p className="text-sm text-[#4A524C] leading-relaxed">{metric.context}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
