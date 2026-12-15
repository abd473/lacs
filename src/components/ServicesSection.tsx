import { ArrowUpLeft } from 'lucide-react';
import {
  SERVICE_FILTERS,
  SERVICES,
  type ServiceCategory,
  type ServiceProgram,
} from '../data/lacsContent';
import { EditorialImage } from './EditorialImage';

interface ServicesSectionProps {
  activeCategory: ServiceCategory;
  onCategoryChange: (category: ServiceCategory) => void;
  onSelectService: (service: ServiceProgram) => void;
}

export function ServicesSection({
  activeCategory,
  onCategoryChange,
  onSelectService,
}: ServicesSectionProps) {
  const filteredServices =
    activeCategory === 'all'
      ? SERVICES
      : SERVICES.filter((service) => service.category === activeCategory);

  return (
    <section id="services" className="py-16 lg:py-24 border-b border-[#E2E2DA] bg-[#F9F9F7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header + Interactive Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#1B4D3E] mb-2">
              خدماتنا وبرامج التمكين
            </p>
            <h2
              className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#141815] leading-snug"
              style={{ textWrap: 'balance' }}
            >
              ستة مسارات متخصصة لتمكين الأفراد وتطوير المؤسسات المجتمعية
            </h2>
          </div>

          <div
            role="group"
            aria-label="تصفية الخدمات حسب المسار"
            className="flex flex-wrap items-center gap-1.5 p-1 bg-[#ECECE5] rounded-lg border border-[#E2E2DA] self-start lg:self-auto"
          >
            {SERVICE_FILTERS.map((filter) => {
              const isSelected = activeCategory === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => onCategoryChange(filter.id)}
                  aria-pressed={isSelected}
                  className={`min-h-[40px] px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4D3E] ${
                    isSelected
                      ? 'bg-white text-[#141815] shadow-xs'
                      : 'text-[#4A524C] hover:text-[#141815]'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredServices.map((service) => {
            const isWideFeatured = activeCategory === 'all' && service.featured;

            return (
              <article
                key={service.id}
                className={`group bg-white border border-[#E2E2DA] rounded-xl overflow-hidden flex flex-col justify-between transition-colors duration-150 hover:border-[#C8C8BC] ${
                  isWideFeatured ? 'md:col-span-2 lg:col-span-2' : ''
                }`}
              >
                <div className={isWideFeatured ? 'grid grid-cols-1 lg:grid-cols-12 h-full' : 'flex flex-col flex-1'}>
                  {/* Visual media for the first 3 core programs */}
                  {service.image && (
                    <div
                      className={
                        isWideFeatured
                          ? 'lg:col-span-6 border-b lg:border-b-0 lg:border-l border-[#E2E2DA]'
                          : 'border-b border-[#E2E2DA]'
                      }
                    >
                      <EditorialImage
                        src={service.image}
                        alt={service.imageAlt || service.title}
                        aspectClass={isWideFeatured ? 'aspect-[4/3] lg:h-full' : 'aspect-[4/3]'}
                        fallbackTitle={service.title}
                      />
                    </div>
                  )}

                  {/* Service Details */}
                  <div
                    className={`p-6 sm:p-7 flex flex-col justify-between flex-1 ${
                      isWideFeatured ? 'lg:col-span-6' : ''
                    }`}
                  >
                    <div>
                      {/* Unboxed Metadata with Typographic Separators (Zero-Pill Rule) */}
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#4A524C] mb-3">
                        <span className="font-mono font-medium text-[#1B4D3E] tabular-nums">
                          {service.index}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-medium text-[#141815]">{service.categoryLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span>{service.duration}</span>
                      </div>

                      <h3 className="font-display text-lg sm:text-xl font-bold text-[#141815] leading-snug mb-3">
                        {service.title}
                      </h3>

                      <p className="text-sm text-[#4A524C] leading-[1.75] mb-5">
                        {service.summary}
                      </p>

                      <ul className="space-y-2 border-t border-[#E2E2DA] pt-4 mb-6">
                        {service.outcomes.map((outcome) => (
                          <li
                            key={outcome}
                            className="text-xs sm:text-sm text-[#2A302B] leading-relaxed flex items-start gap-2"
                          >
                            <span className="text-[#1B4D3E] font-bold mt-0.5" aria-hidden="true">
                              —
                            </span>
                            <span>{outcome}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-4 border-t border-[#E2E2DA] flex items-center justify-between gap-4">
                      <span className="text-xs text-[#4A524C] truncate">{service.locations}</span>

                      <button
                        type="button"
                        onClick={() => onSelectService(service)}
                        className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 text-xs sm:text-sm font-medium text-[#1B4D3E] bg-[#F1F1EC] hover:bg-[#1B4D3E] hover:text-white rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4D3E]"
                      >
                        <span>التقديم للمسار</span>
                        <ArrowUpLeft className="w-4 h-4" aria-hidden="true" />
                      </button>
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
}
