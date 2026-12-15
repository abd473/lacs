import { useEffect, useState, type FormEvent } from 'react';
import { AlertCircle, CheckCircle2, Mail, MapPin, Phone } from 'lucide-react';
import { GOVERNORATES, SERVICES } from '../data/lacsContent';

type InquiryType = 'program' | 'initiative' | 'partnership';

interface SubmittedRecord {
  referenceId: string;
  inquiryTypeLabel: string;
  fullName: string;
  programTitle: string;
  governorate: string;
  submittedAt: string;
}

interface ContactSectionProps {
  selectedProgramId: string;
  onProgramChange: (programId: string) => void;
}

const INQUIRY_TYPES: { id: InquiryType; label: string }[] = [
  { id: 'program', label: 'تقديم على برنامج' },
  { id: 'initiative', label: 'مقترح مبادرة مجتمعية' },
  { id: 'partnership', label: 'شراكة مؤسسية' },
];

const STORAGE_KEY = 'lacs_palestine_inquiries';

export function ContactSection({
  selectedProgramId,
  onProgramChange,
}: ContactSectionProps) {
  const [inquiryType, setInquiryType] = useState<InquiryType>('program');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [governorate, setGovernorate] = useState(GOVERNORATES[0]);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedRecord, setSubmittedRecord] = useState<SubmittedRecord | null>(null);
  const [savedHistory, setSavedHistory] = useState<SubmittedRecord[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as SubmittedRecord[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    if (selectedProgramId) {
      setInquiryType('program');
      setSubmittedRecord(null);
    }
  }, [selectedProgramId]);

  const validate = (): Record<string, string> => {
    const nextErrors: Record<string, string> = {};

    if (fullName.trim().length < 3) {
      nextErrors.fullName = 'يرجى إدخال الاسم الكامل (3 أحرف على الأقل).';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      nextErrors.email = 'يرجى إدخال بريد إلكتروني صحيح.';
    }

    const cleanedPhone = phone.replace(/[\s-]/g, '');
    const phoneRegex = /^(\+970|\+972|0)(5[0-9]|2|4|8|9)[0-9]{7}$/;
    if (!phoneRegex.test(cleanedPhone)) {
      nextErrors.phone = 'يرجى إدخال رقم هاتف فلسطيني صحيح (مثال: 0599123456).';
    }

    if (message.trim().length < 15) {
      nextErrors.message = 'يرجى كتابة نبذة لا تقل عن 15 حرفاً حول طلبكم أو اهتمامكم.';
    }

    return nextErrors;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    const programObj = SERVICES.find((s) => s.id === selectedProgramId) ?? SERVICES[0];
    const typeLabel =
      INQUIRY_TYPES.find((t) => t.id === inquiryType)?.label ?? 'تقديم على برنامج';

    const newRecord: SubmittedRecord = {
      referenceId: `LACS-${new Date().getFullYear()}-${String(
        Math.floor(1000 + Math.random() * 9000)
      )}`,
      inquiryTypeLabel: typeLabel,
      fullName: fullName.trim(),
      programTitle:
        inquiryType === 'program' ? programObj.title : typeLabel,
      governorate,
      submittedAt: new Date().toLocaleDateString('ar-PS', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      }),
    };

    const updatedHistory = [newRecord, ...savedHistory].slice(0, 5);
    setSavedHistory(updatedHistory);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedHistory));
    } catch {
      // Ignore storage quota errors cleanly
    }

    setSubmittedRecord(newRecord);
    setFullName('');
    setEmail('');
    setPhone('');
    setMessage('');
  };

  return (
    <section id="contact" className="py-16 lg:py-24 bg-white border-b border-[#E2E2DA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Institutional Contact & Direct Channels */}
          <div className="lg:col-span-5">
            <p className="text-xs font-medium text-[#1B4D3E] mb-2">
              التسجيل والشراكات
            </p>
            <h2
              className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#141815] leading-snug mb-4"
              style={{ textWrap: 'balance' }}
            >
              تقدّم لبرامجنا أو اقترح مبادرة مجتمعية في منطقتك
            </h2>
            <p className="text-sm sm:text-base text-[#4A524C] leading-[1.75] mb-8">
              تستقبل فرقنا طلبات الالتحاق بالدفعات التدريبية الجديدة ومقترحات الشراكة مع
              الجمعيات والبلديات على مدار العام، وتتم مراجعة كل طلب والرد عليه خلال يومي عمل.
            </p>

            <div className="border border-[#E2E2DA] rounded-xl bg-[#F9F9F7] divide-y divide-[#E2E2DA]">
              <div className="p-5 flex items-start gap-3.5">
                <MapPin className="w-5 h-5 text-[#1B4D3E] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <div className="text-sm font-semibold text-[#141815]">المقر الرئيسي — رام الله</div>
                  <div className="text-xs sm:text-sm text-[#4A524C] mt-1">
                    حي الماصيون، شارع يافا، مبنى المركز المجتمعي — الطابق الثالث
                  </div>
                </div>
              </div>

              <div className="p-5 flex items-start gap-3.5">
                <Phone className="w-5 h-5 text-[#1B4D3E] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <div className="text-sm font-semibold text-[#141815]">الهاتف الرسمي</div>
                  <div className="text-xs sm:text-sm text-[#4A524C] mt-1 font-mono tabular-nums" dir="ltr">
                    +970 2 296 4410
                  </div>
                </div>
              </div>

              <div className="p-5 flex items-start gap-3.5">
                <Mail className="w-5 h-5 text-[#1B4D3E] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <div className="text-sm font-semibold text-[#141815]">البريد المؤسسي</div>
                  <div className="text-xs sm:text-sm text-[#4A524C] mt-1 font-mono">
                    programs@lacs-palestine.org
                  </div>
                </div>
              </div>
            </div>

            {savedHistory.length > 0 && (
              <div className="mt-6 border border-[#E2E2DA] rounded-xl p-5 bg-[#F9F9F7]">
                <div className="text-xs font-semibold text-[#141815] mb-3">
                  الطلبات المسجلة عبر هذا المتصفح
                </div>
                <div className="space-y-2.5">
                  {savedHistory.map((item) => (
                    <div
                      key={item.referenceId}
                      className="text-xs text-[#4A524C] flex flex-wrap items-center justify-between gap-2 pb-2 last:pb-0 border-b last:border-b-0 border-[#E2E2DA]"
                    >
                      <span className="font-medium text-[#141815]">{item.programTitle}</span>
                      <span className="font-mono tabular-nums text-[#1B4D3E]">
                        {item.referenceId}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Validated Application / Inquiry Form */}
          <div className="lg:col-span-7 border border-[#E2E2DA] rounded-xl p-6 sm:p-8 bg-[#F9F9F7]">
            {submittedRecord ? (
              <div
                role="status"
                aria-live="polite"
                className="bg-white border border-[#1B4D3E]/30 rounded-xl p-6 sm:p-8"
              >
                <div className="flex items-start gap-3 mb-4">
                  <CheckCircle2
                    className="w-6 h-6 text-[#1B4D3E] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-display text-xl font-bold text-[#141815]">
                      تم استلام طلبكم بنجاح
                    </h3>
                    <p className="text-sm text-[#4A524C] mt-1">
                      شكراً لتواصلكم مع مؤسسة LACS، سيقوم منسق البرامج بمراجعة الطلب والتواصل
                      معكم خلال يومي عمل.
                    </p>
                  </div>
                </div>

                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-5 border-t border-b border-[#E2E2DA] my-5 text-sm">
                  <div>
                    <dt className="text-xs text-[#4A524C]">الرقم المرجعي</dt>
                    <dd className="font-mono font-semibold text-[#1B4D3E] tabular-nums mt-1">
                      {submittedRecord.referenceId}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#4A524C]">مقدّم الطلب</dt>
                    <dd className="font-medium text-[#141815] mt-1">{submittedRecord.fullName}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#4A524C]">المسار / النوع</dt>
                    <dd className="font-medium text-[#141815] mt-1">
                      {submittedRecord.programTitle}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#4A524C]">المحافظة</dt>
                    <dd className="font-medium text-[#141815] mt-1">
                      {submittedRecord.governorate}
                    </dd>
                  </div>
                </dl>

                <button
                  type="button"
                  onClick={() => setSubmittedRecord(null)}
                  className="min-h-[44px] px-5 py-2.5 text-sm font-medium text-white bg-[#1B4D3E] rounded-lg hover:bg-[#143B2F] transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4D3E]"
                >
                  تقديم طلب آخر
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                {/* Inquiry Type Switcher */}
                <div>
                  <span className="block text-sm font-semibold text-[#141815] mb-2.5">
                    نوع الطلب
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 p-1 bg-[#ECECE5] rounded-lg border border-[#E2E2DA]">
                    {INQUIRY_TYPES.map((type) => {
                      const active = inquiryType === type.id;
                      return (
                        <button
                          key={type.id}
                          type="button"
                          onClick={() => setInquiryType(type.id)}
                          aria-pressed={active}
                          className={`min-h-[40px] px-3 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4D3E] ${
                            active
                              ? 'bg-white text-[#141815] shadow-xs'
                              : 'text-[#4A524C] hover:text-[#141815]'
                          }`}
                        >
                          {type.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="fullName"
                      className="block text-sm font-medium text-[#141815] mb-1.5"
                    >
                      الاسم الكامل
                    </label>
                    <input
                      id="fullName"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="الاسم الثلاثي"
                      aria-invalid={Boolean(errors.fullName)}
                      className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-white border border-[#D4D4CA] rounded-lg text-[#141815] placeholder:text-[#7A827C] focus:outline-none focus:border-[#1B4D3E] focus:ring-1 focus:ring-[#1B4D3E]"
                    />
                    {errors.fullName && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#991B1B]">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.fullName}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-sm font-medium text-[#141815] mb-1.5"
                    >
                      رقم الهاتف
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      dir="ltr"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="0599123456"
                      aria-invalid={Boolean(errors.phone)}
                      className="w-full min-h-[44px] px-3.5 py-2.5 text-sm text-right bg-white border border-[#D4D4CA] rounded-lg text-[#141815] placeholder:text-[#7A827C] focus:outline-none focus:border-[#1B4D3E] focus:ring-1 focus:ring-[#1B4D3E]"
                    />
                    {errors.phone && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#991B1B]">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.phone}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium text-[#141815] mb-1.5"
                    >
                      البريد الإلكتروني
                    </label>
                    <input
                      id="email"
                      type="email"
                      dir="ltr"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@example.com"
                      aria-invalid={Boolean(errors.email)}
                      className="w-full min-h-[44px] px-3.5 py-2.5 text-sm text-right bg-white border border-[#D4D4CA] rounded-lg text-[#141815] placeholder:text-[#7A827C] focus:outline-none focus:border-[#1B4D3E] focus:ring-1 focus:ring-[#1B4D3E]"
                    />
                    {errors.email && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#991B1B]">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="governorate"
                      className="block text-sm font-medium text-[#141815] mb-1.5"
                    >
                      المحافظة
                    </label>
                    <select
                      id="governorate"
                      value={governorate}
                      onChange={(e) => setGovernorate(e.target.value)}
                      className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-white border border-[#D4D4CA] rounded-lg text-[#141815] focus:outline-none focus:border-[#1B4D3E] focus:ring-1 focus:ring-[#1B4D3E]"
                    >
                      {GOVERNORATES.map((gov) => (
                        <option key={gov} value={gov}>
                          {gov}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {inquiryType === 'program' && (
                  <div>
                    <label
                      htmlFor="programSelect"
                      className="block text-sm font-medium text-[#141815] mb-1.5"
                    >
                      المسار أو الخدمة المطلوبة
                    </label>
                    <select
                      id="programSelect"
                      value={selectedProgramId}
                      onChange={(e) => onProgramChange(e.target.value)}
                      className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-white border border-[#D4D4CA] rounded-lg text-[#141815] focus:outline-none focus:border-[#1B4D3E] focus:ring-1 focus:ring-[#1B4D3E]"
                    >
                      {SERVICES.map((service) => (
                        <option key={service.id} value={service.id}>
                          {service.index} {service.title}
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-[#141815] mb-1.5"
                  >
                    نبذة عن الدافع أو تفاصيل الطلب
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="اذكر بإيجاز خلفيتك التعليمية أو المبادرة التي ترغب بتنفيذها في مجتمعك..."
                    aria-invalid={Boolean(errors.message)}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D4D4CA] rounded-lg text-[#141815] placeholder:text-[#7A827C] focus:outline-none focus:border-[#1B4D3E] focus:ring-1 focus:ring-[#1B4D3E]"
                  />
                  {errors.message && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#991B1B]">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <span className="text-xs text-[#4A524C]">
                    تُحفظ البيانات بسرية تامة لأغراض القبول والتنسيق فقط.
                  </span>

                  <button
                    type="submit"
                    className="min-h-[44px] px-7 py-2.5 text-sm font-medium text-white bg-[#1B4D3E] rounded-lg hover:bg-[#143B2F] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4D3E]"
                  >
                    إرسال الطلب
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
