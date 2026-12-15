import { useState } from 'react';
import { Check } from 'lucide-react';
import { STRATEGIC_PILLARS, VISION_TABS, type VisionTabItem } from '../data/lacsContent';

export function VisionSection() {
  const [activeTabId, setActiveTabId] = useState<VisionTabItem['id']>('vision');

  const activeTab = VISION_TABS.find((t) => t.id === activeTabId) ?? VISION_TABS[0];

  return (
    <section id="vision" className="py-16 lg:py-24 border-b border-[#E2E2DA] bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header + Interactive Charter Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#E2E2DA]">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#1B4D3E] mb-2">
              الرؤية المؤسسية والمنهجية
            </p>
            <h2
              className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#141815] leading-snug"
              style={{ textWrap: 'balance' }}
            >
              نستثمر في الإنسان والمكان لنبني نماذج تنموية تنطلق من قلب المجتمع
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="أقسام الرؤية والرسالة"
            className="inline-flex items-center gap-1 p-1 bg-[#F1F1EC] rounded-lg border border-[#E2E2DA] self-start lg:self-auto"
          >
            {VISION_TABS.map((tab) => {
              const isActive = tab.id === activeTabId;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTabId(tab.id)}
                  className={`min-h-[40px] px-4 py-2 text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4D3E] ${
                    isActive
                      ? 'bg-white text-[#141815] shadow-xs'
                      : 'text-[#4A524C] hover:text-[#141815]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Editorial Grid */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Active Charter Content + Pull Quote */}
          <div className="lg:col-span-7" role="tabpanel">
            <h3
              className="font-display text-xl sm:text-2xl font-semibold text-[#141815] leading-relaxed mb-4"
              style={{ textWrap: 'balance' }}
            >
              {activeTab.headline}
            </h3>

            <p className="text-base text-[#4A524C] leading-[1.8] max-w-prose mb-8">
              {activeTab.body}
            </p>

            <ul className="space-y-3.5 mb-10">
              {activeTab.highlights.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm sm:text-base text-[#141815]">
                  <Check
                    className="w-4 h-4 text-[#1B4D3E] mt-1.5 shrink-0"
                    strokeWidth={2.25}
                    aria-hidden="true"
                  />
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>

            {/* Editorial Pull Quote with Top/Bottom Hairlines (No thick left/right accent bar) */}
            <blockquote className="py-6 border-t border-b border-[#E2E2DA]">
              <p className="font-display text-lg sm:text-xl text-[#141815] leading-relaxed">
                «تمكين الشباب في فلسطين ليس نشاطاً موسمياً؛ بل هو بناءُ قدرةٍ دائمة على
                العمل والإنتاج والمشاركة في صياغة القرار المحلي.»
              </p>
              <footer className="mt-3 text-xs sm:text-sm text-[#4A524C]">
                ميثاق العمل التنموي — مؤسسة LACS فلسطين
              </footer>
            </blockquote>
          </div>

          {/* 3 Strategic Pillars Separated by Hairlines */}
          <div className="lg:col-span-5 bg-[#F9F9F7] border border-[#E2E2DA] rounded-xl p-6 sm:p-8">
            <h3 className="font-display text-lg font-semibold text-[#141815] pb-4 border-b border-[#E2E2DA]">
              ركائز العمل الاستراتيجية
            </h3>

            <div className="divide-y divide-[#E2E2DA]">
              {STRATEGIC_PILLARS.map((pillar) => (
                <div key={pillar.number} className="py-5 first:pt-5 last:pb-0">
                  <div className="flex items-baseline gap-2.5 mb-2">
                    <span className="font-mono text-sm font-medium text-[#1B4D3E] tabular-nums">
                      {pillar.number}
                    </span>
                    <h4 className="font-display text-base font-semibold text-[#141815]">
                      {pillar.title}
                    </h4>
                  </div>
                  <p className="text-sm text-[#4A524C] leading-[1.7]">{pillar.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
