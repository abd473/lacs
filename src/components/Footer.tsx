export function Footer() {
  return (
    <footer className="bg-[#F9F9F7] py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-[#E2E2DA]">
          <div className="md:col-span-5">
            <a
              href="#top"
              className="font-display text-lg font-bold text-[#141815] inline-block mb-3"
            >
              مؤسسة LACS
            </a>
            <p className="text-sm text-[#4A524C] leading-relaxed max-w-sm">
              مؤسسة فلسطينية مستقلة تُعنى بتمكين الشباب مهنياً واقتصادياً وتعزيز المبادرات
              المجتمعية المستدامة في الضفة الغربية والقدس وقطاع غزة.
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold text-[#141815] mb-3">الأقسام الرئيسية</h3>
            <ul className="space-y-2 text-sm text-[#4A524C]">
              <li>
                <a href="#vision" className="hover:text-[#141815] transition-colors">
                  الرؤية والمنهجية
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#141815] transition-colors">
                  الخدمات والبرامج
                </a>
              </li>
              <li>
                <a href="#impact" className="hover:text-[#141815] transition-colors">
                  الأثر الميداني
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#141815] transition-colors">
                  التسجيل والشراكات
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold text-[#141815] mb-3">مواعيد العمل والمقر</h3>
            <p className="text-sm text-[#4A524C] leading-relaxed">
              رام الله — حي الماصيون، شارع يافا
            </p>
            <p className="text-sm text-[#4A524C] mt-1">
              الأحد – الخميس · 08:30 صباحاً – 04:00 عصراً
            </p>
            <p className="text-xs text-[#4A524C] mt-3 font-mono">
              programs@lacs-palestine.org
            </p>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#4A524C]">
          <span>© 2026 مؤسسة LACS في فلسطين. جميع الحقوق محفوظة.</span>
          <span>فلسطين · برامج تمكين الشباب والمجتمع</span>
        </div>
      </div>
    </footer>
  );
}
