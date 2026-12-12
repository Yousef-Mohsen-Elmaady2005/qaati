import { FaInstagram, FaTiktok, FaWhatsapp } from "react-icons/fa6";
import { FiMapPin, FiPhone } from "react-icons/fi";

const services = ["القاعات", "الشاليهات", "المطاعم", "الكافيهات", "الزهور", "الديكور", "التصوير"];
const quickLinks = [
  ["الرئيسية", "#hero"],
  ["الباقات", "#packages"],
  ["كيف تعمل", "#steps"],
  ["انضم كمزود خدمة الآن", "#provider-signup"],
];
const supportLinks = [
  ["تواصل معنا", "#faq"],
  ["الأسئلة الشائعة", "#faq"],
  ["سياسة الخصوصية", "#faq"],
  ["الشروط والأحكام", "#faq"],
  ["الإلغاء والاسترداد", "#faq"],
];

function Footer() {
  return (
    <footer
      id="footer"
      aria-label="تذييل الصفحة"
      className="bg-[linear-gradient(110deg,#A65D69_0%,#4E131D_100%)] px-4 pt-10 text-white sm:px-8 sm:pt-14 lg:px-12 lg:pt-16 xl:px-16 2xl:min-h-[478px] 2xl:px-[140px] 2xl:pt-[100px]"
    >
      <div className="mx-auto w-full max-w-[1640px] 2xl:flex 2xl:min-h-[378px] 2xl:flex-col">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:gap-10 2xl:grid-cols-[1.5fr_repeat(4,minmax(0,1fr))] [direction:rtl]">
          <div className="text-right lg:col-span-1">
            <a href="#hero" aria-label="قاعاتي، الرئيسية" className="mb-3 block h-[68px] w-[70px]">
              <img className="h-full w-full object-contain" src="/images/qaati-logo.png" alt="قاعاتي" />
            </a>
            <p className="mb-5 max-w-[360px] text-[13px] leading-6 text-white/90 sm:text-sm">
             منصة تجمع لك خدمات تجهيز المناسبات، وتساعدك على اكتشاف الخيارات المناسبة والمقارنة بينها وحجزها بسهولة.
            </p>
            <nav aria-label="حساباتنا على مواقع التواصل" className="flex items-center justify-end gap-[10px] [direction:ltr]">
              <a href="https://www.instagram.com/" aria-label="إنستغرام" className="flex h-10 w-10 items-center justify-center rounded-md bg-white/10 p-2 text-xl transition-colors hover:bg-white/20">
                <FaInstagram aria-hidden="true" />
              </a>
              <a href="https://www.tiktok.com/" aria-label="تيك توك" className="flex h-10 w-10 items-center justify-center rounded-md bg-white/10 p-2 text-xl transition-colors hover:bg-white/20">
                <FaTiktok aria-hidden="true" />
              </a>
              <a href="https://www.whatsapp.com/" aria-label="واتساب" className="flex h-10 w-10 items-center justify-center rounded-md bg-white/10 p-2 text-xl transition-colors hover:bg-white/20">
                <FaWhatsapp aria-hidden="true" />
              </a>
            </nav>
          </div>

          <FooterColumn title="خدماتنا" items={services.map((label) => [label, "#services"])} />
          <FooterColumn title="روابط سريعة" items={quickLinks} />
          <div className="text-right" dir="rtl">
            <h2 className="mb-4 text-[16px] font-semibold leading-6">الدعم والمساعدة</h2>
            <ul className="space-y-2.5 text-[13px] leading-5 text-white/80">
              {supportLinks.map(([label, href]) => (
                <li key={label}><a className="transition-colors hover:text-white" href={href}>{label}</a></li>
              ))}
            </ul>
          </div>
          <div className="text-right" dir="rtl">
            <h2 className="mb-4 text-[16px] font-semibold leading-6">معلومات التواصل</h2>
            <ul className="space-y-3 text-[13px] leading-5 text-white/80">
              <li className="flex items-center gap-2"><FiMapPin aria-hidden="true" /> مصر</li>
              <li><a className="flex items-center gap-2 transition-colors hover:text-white" href="tel:+201084312978"><FiPhone aria-hidden="true" /> +201084312978</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-white/20 pt-6 pb-4 text-center text-[12px] leading-4 text-white/80 sm:mt-10 sm:pt-7 sm:pb-5 2xl:mt-auto 2xl:pt-[30px] 2xl:pb-[18px]">
          © 2026 لدى موقعنا جميع الحقوق محفوظة.
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, items }) {
  return (
    <nav className="text-right" dir="rtl" aria-label={title}>
      <h2 className="mb-4 text-[16px] font-semibold leading-6">{title}</h2>
      <ul className="space-y-2.5 text-[13px] leading-5 text-white/80">
        {items.map(([label, href]) => (
          <li key={label}><a className="transition-colors hover:text-white" href={href}>{label}</a></li>
        ))}
      </ul>
    </nav>
  );
}

export default Footer;
