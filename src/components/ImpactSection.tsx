import { CASE_STUDIES, IMPACT_FIELD_IMAGE, TESTIMONIALS } from '../data/lacsContent';
import { EditorialImage } from './EditorialImage';

export function ImpactSection() {
  return (
    <>
      {/* Field Impact & Case Studies */}
      <section id="impact" className="py-16 lg:py-24 border-b border-[#E2E2DA] bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-medium text-[#1B4D3E] mb-2">
              الأثر الميداني ودراسات الحالة
            </p>
            <h2
              className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#141815] leading-snug"
              style={{ textWrap: 'balance' }}
            >
              نتائج موثّقة من برامجنا في المحافظات الفلسطينية
            </h2>
          </div>

          {/* Lead Field Story */}
          <article className="group border border-[#E2E2DA] rounded-xl overflow-hidden bg-[#F9F9F7] mb-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-7 border-b lg:border-b-0 lg:border-l border-[#E2E2DA]">
                <EditorialImage
                  src={IMPACT_FIELD_IMAGE}
                  alt="متطوعون شباب في فلسطين يزرعون أشتال الزيتون ويؤهلون مكتبة وحديقة مجتمعية"
                  aspectClass="aspect-video lg:h-full"
                  fallbackTitle="مبادرة تأهيل المساحات المجتمعية والحدائق التعليمية"
                />
              </div>

              <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#4A524C] mb-3">
                    <span className="font-medium text-[#1B4D3E]">تقرير ميداني</span>
                    <span aria-hidden="true">·</span>
                    <span>2024–2026</span>
                    <span aria-hidden="true">·</span>
                    <span>القرى والمخيمات</span>
                  </div>

                  <h3 className="font-display text-xl sm:text-2xl font-bold text-[#141815] leading-snug mb-4">
                    تأهيل 18 مساحة ثقافية وحديقة قراءة مجتمعية بقيادة الفرق الشبابية
                  </h3>

                  <p className="text-sm sm:text-base text-[#4A524C] leading-[1.75] mb-6">
                    بالشراكة مع المجالس المحلية والمراكز الشعبية، قاد 260 متطوعاً ومتطوعة
                    أعمال الترميم والزراعة وتجهيز المكتبات المفتوحة في 18 تجمعاً سكنياً،
                    لتستقبل اليوم أكثر من 3,400 طفل ويافع شهرياً في أنشطة القراءة والتعلم.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-5 border-t border-[#E2E2DA]">
                  <div>
                    <div className="font-display text-2xl font-bold text-[#1B4D3E] tabular-nums">
                      18 مساحة
                    </div>
                    <div className="text-xs text-[#4A524C] mt-1">مؤهلة بالكامل خلال 24 شهراً</div>
                  </div>
                  <div>
                    <div className="font-display text-2xl font-bold text-[#141815] tabular-nums">
                      3,400+
                    </div>
                    <div className="text-xs text-[#4A524C] mt-1">مستفيد شهري من الأنشطة</div>
                  </div>
                </div>
              </div>
            </div>
          </article>

          {/* Secondary Quantified Case Studies */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {CASE_STUDIES.map((study) => (
              <article
                key={study.id}
                className="border border-[#E2E2DA] rounded-xl p-6 sm:p-8 bg-[#F9F9F7] flex flex-col justify-between"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#4A524C] mb-3">
                    <span>{study.region}</span>
                    <span aria-hidden="true">·</span>
                    <span>{study.timeframe}</span>
                  </div>

                  <h3 className="font-display text-lg sm:text-xl font-bold text-[#141815] mb-3">
                    {study.title}
                  </h3>

                  <p className="text-base font-semibold text-[#1B4D3E] tabular-nums mb-3">
                    {study.metric}
                  </p>

                  <p className="text-sm text-[#4A524C] leading-[1.75]">{study.summary}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Attributable Testimonials */}
      <section id="testimonials" className="py-16 lg:py-20 border-b border-[#E2E2DA] bg-[#F9F9F7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-medium text-[#1B4D3E] mb-2">
              شهادات المشاركين والشركاء
            </p>
            <h2
              className="font-display text-2xl sm:text-3xl font-bold text-[#141815] leading-snug"
              style={{ textWrap: 'balance' }}
            >
              تجارب حقيقية في التحوّل المهني وبناء المشاريع
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {TESTIMONIALS.map((item) => (
              <figure
                key={item.id}
                className="bg-white border border-[#E2E2DA] rounded-xl p-6 sm:p-8 flex flex-col justify-between"
              >
                <blockquote className="text-sm sm:text-base text-[#141815] leading-[1.8] mb-6">
                  «{item.quote}»
                </blockquote>

                <figcaption className="pt-5 border-t border-[#E2E2DA] space-y-1.5">
                  <div className="text-sm font-bold text-[#141815]">{item.name}</div>
                  <div className="text-xs text-[#4A524C]">
                    {item.role} · {item.city}
                  </div>
                  <div className="text-xs font-medium text-[#1B4D3E] pt-1">
                    النتيجة: {item.outcome}
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
