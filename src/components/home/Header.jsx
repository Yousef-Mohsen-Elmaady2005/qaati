import { useState } from "react";
import { FiChevronDown, FiMenu, FiMoon, FiX } from "react-icons/fi";
import { Link } from "react-router-dom";

const serviceLinks = [
  { label: "كل الخدمات", href: "#services" },
  { label: "القاعات والشاليهات", href: "#venues", selected: true },
  { label: "المطاعم والكافيهات", href: "#catering" },
  { label: "الزهور والديكور", href: "#services" },
  { label: "التصوير", href: "#photography" },
];

function NavigationLinks({ onNavigate, mobile = false }) {
  return (
    <nav aria-label="التنقل الرئيسي" className={mobile ? "flex flex-col gap-2" : "flex items-center gap-6"}>
      <a
        href="#hero"
        onClick={onNavigate}
        className={`flex h-10 items-center justify-center rounded-full bg-white/10 px-4 text-sm text-white transition hover:bg-white/20 ${mobile ? "w-full" : "min-w-[89px]"}`}
      >
        الرئيسية
      </a>

      <details className="group relative">
        <summary className={`flex h-10 cursor-pointer list-none items-center justify-center gap-2 text-sm text-white [&::-webkit-details-marker]:hidden ${mobile ? "w-full rounded-xl px-4 hover:bg-white/10" : "min-w-[150px]"}`}>
          <span>استكشف الخدمات</span>
          <FiChevronDown className="h-4 w-4 shrink-0 transition-transform group-open:rotate-180" />
        </summary>
        <div className={`z-30 overflow-hidden rounded-xl bg-white py-1 text-[#292323] shadow-xl ${mobile ? "mt-1 w-full" : "absolute right-0 top-full mt-2 w-[202px]"}`}>
          {serviceLinks.map(({ label, href, selected }) => (
            <a
              key={label}
              href={href}
              onClick={onNavigate}
              className={`flex h-11 items-center justify-start px-3 text-right text-sm transition hover:bg-[#f5e9eb] ${selected ? "bg-[#a65d69] text-white hover:bg-[#a65d69]" : "text-[#292323]"}`}
            >
              {label}
            </a>
          ))}
        </div>
      </details>

      <a
        href="#packages"
        onClick={onNavigate}
        className={`flex h-10 items-center justify-center text-sm text-white transition hover:text-white/70 ${mobile ? "w-full rounded-xl px-4 hover:bg-white/10" : "min-w-[47px]"}`}
      >
        الباقات
      </a>
      <a
        href="#steps"
        onClick={onNavigate}
        className={`flex h-10 items-center justify-center text-sm text-white transition hover:text-white/70 ${mobile ? "w-full rounded-xl px-4 hover:bg-white/10" : "min-w-[118px]"}`}
      >
        كيف تعمل المنصة
      </a>
    </nav>
  );
}

function AccountControls({ mobile = false }) {
  const [language, setLanguage] = useState("ar");
  const isSignedIn = window.sessionStorage.getItem("qaati-demo-user") === "true";

  return (
    <div dir="ltr" className={`flex items-center gap-2 ${mobile ? "flex-wrap" : ""}`}>
      {isSignedIn ? (
        <button type="button" dir="ltr" className="flex h-[68px] shrink-0 items-center gap-[10px] rounded-full px-5 text-white transition hover:bg-white/10">
          <FiChevronDown className="h-6 w-6 shrink-0" />
          <span dir="rtl" className="flex w-[92px] flex-col items-end text-right">
            <span className="whitespace-nowrap text-sm font-semibold leading-6">حسام عبدالله</span>
            <span className="text-xs leading-4 text-white/80">حسابي</span>
          </span>
          <img src="/images/personal.jpg" alt="" className="h-12 w-12 shrink-0 rounded-full object-cover" />
        </button>
      ) : (
        <Link
          to="/login"
          className="flex h-12 w-[130px] shrink-0 items-center justify-center rounded-full bg-[#a65d69] px-3 text-sm leading-6 text-white transition hover:bg-[#954b59]"
        >
          <span className="w-[95px] whitespace-nowrap">تسجيل الدخول</span>
        </Link>
      )}

      <div className="flex h-12 w-[88px] shrink-0 items-center justify-center gap-2 rounded-full bg-white/10 p-2 text-xs text-white">
        <button
          type="button"
          onClick={() => setLanguage("ar")}
          aria-pressed={language === "ar"}
          aria-label="العربية"
          className={`flex h-8 w-8 items-center justify-center rounded-full transition ${language === "ar" ? "bg-white/20" : "hover:bg-white/10"}`}
        >
          ع
        </button>
        <button
          type="button"
          onClick={() => setLanguage("en")}
          aria-pressed={language === "en"}
          aria-label="English"
          className={`flex h-8 w-8 items-center justify-center rounded-full transition ${language === "en" ? "bg-white/20" : "hover:bg-white/10"}`}
        >
          En
        </button>
      </div>

      <button
        type="button"
        aria-label="تغيير المظهر"
        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
      >
        <FiMoon className="h-5 w-5" />
      </button>
    </div>
  );
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="absolute inset-x-0 top-0 z-30 px-5 pt-3 sm:px-8 lg:px-10" aria-label="رأس الصفحة">
      <div className="relative mx-auto flex h-12 w-full max-w-[1640px] items-center justify-between">
        <div className="flex items-center gap-8">
          <a href="#hero" aria-label="قاعاتي، الرئيسية" className="flex h-[50.93px] w-[43.61px] shrink-0 items-center justify-center">
            <img src="/images/qaati-logo.png" alt="قاعاتي" className="h-full w-full object-contain" />
          </a>
          <div className="hidden lg:block">
            <NavigationLinks />
          </div>
        </div>

        <div className="hidden items-center lg:flex">
          <AccountControls />
        </div>

        <button
          type="button"
          aria-label={menuOpen ? "إغلاق القائمة" : "فتح القائمة"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
          className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white lg:hidden"
        >
          {menuOpen ? <FiX className="h-5 w-5" /> : <FiMenu className="h-5 w-5" />}
        </button>

        {menuOpen && (
          <div className="absolute inset-x-0 top-14 rounded-2xl border border-white/15 bg-[#251d1a]/95 p-4 shadow-2xl backdrop-blur-xl lg:hidden">
            <NavigationLinks mobile onNavigate={closeMenu} />
            <div className="mt-4 border-t border-white/15 pt-4">
              <AccountControls mobile />
            </div>
          </div>
        )}
      </div>
    </header>
  );
}

export default Header;
