import {
  FaCamera,
  FaCakeCandles,
  FaGem,
  FaSeedling,
  FaUtensils,
} from "react-icons/fa6";
import { FiUsers } from "react-icons/fi";
import SectionFrame from "./SectionFrame";

function SparklesIcon({ className = "", size = 14 }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 32 32" width={size} height={size} className={className} fill="currentColor">
      <path d="M12 2.5c1.8 7.5 3.2 8.9 10.7 10.7-7.5 1.8-8.9 3.2-10.7 10.7C10.2 16.4 8.8 15 1.3 13.2 8.8 11.4 10.2 10 12 2.5Z" />
      <path d="M25 1c.9 3.7 1.6 4.4 5.3 5.3C26.6 7.2 25.9 7.9 25 11.6 24.1 7.9 23.4 7.2 19.7 6.3 23.4 5.4 24.1 4.7 25 1Z" />
    </svg>
  );
}

function BookmarkHeartIcon({ className = "" }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width={14} height={14} className={className} fill="currentColor">
      <path d="M7 2.5h10A2.5 2.5 0 0 1 19.5 5v17L12 17.5 4.5 22V5A2.5 2.5 0 0 1 7 2.5Z" />
      <path d="m12 13.4-3-2.8a1.9 1.9 0 0 1 2.7-2.7l.3.3.3-.3a1.9 1.9 0 0 1 2.7 2.7l-3 2.8Z" fill="white" />
    </svg>
  );
}

function CelebrationBurstIcon({ className = "" }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width={14} height={14} className={className} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
      <path d="M12 1.5v3.7m0 13.6v3.7M1.5 12h3.7m13.6 0h3.7M4.6 4.6l2.6 2.6m9.6 9.6 2.6 2.6m0-14.8-2.6 2.6m-9.6 9.6-2.6 2.6" />
      <circle cx="12" cy="12" r="2" fill="currentColor" stroke="none" />
    </svg>
  );
}

function BalloonHeartIcon({ className = "" }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width={14} height={14} className={className} fill="none">
      <path d="M8 2.5c-2.5 0-4.2 2-4.2 4.5S5.4 12.2 8 12.2s4.2-2.7 4.2-5.2S10.5 2.5 8 2.5Zm8 1.2c-2 0-3.5 1.7-3.5 3.8s1.4 4.4 3.5 4.4 3.5-2.3 3.5-4.4-1.5-3.8-3.5-3.8Z" fill="currentColor" />
      <path d="m7.2 12.5 1 2.3 1-2.3m6.3 0 1 2.3 1-2.3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M8.1 6.2c.8-1 2.2-.5 2.2.5 0 .9-1.3 1.8-2.2 2.4-.9-.6-2.2-1.5-2.2-2.4 0-1 1.4-1.5 2.2-.5Z" fill="white" />
    </svg>
  );
}

const packages = [
  {
    id: "laylat-al-omr",
    logo: "/images/1-6.png",
    title: "باقة ليلة العمر",
    description: "كل تفاصيل يومك المميز في باقة واحدة، من القاعة والضيافة إلى الديكور والتصوير.",
    tag: "🔥 الأكثر طلباً",
    guests: "حتى 120 ضيفاً",
    discount: "خصم %30",
    priceLabel: "باقات التصوير تبدأ من",
    price: "60,000 ج.م",
    oldPrice: "75,000 ج.م",
    priceNote: "للباقة / ساعتان",
    features: [
      { label: "حجز قاعة فاخرة", icon: FaGem },
      { label: "بوفيه وضيافة", icon: FaUtensils },
      { label: "تنسيق زهور وديكور", icon: FaSeedling },
      { label: "تصوير فوتوغرافي", icon: FaCamera },
    ],
  },
  {
    id: "yomna-al-helw",
    logo: "/images/2-6.png",
    title: "باقة يومنا الحلو",
    description: "احتفلي بخطوبتك مع أجواء رومانسية وتفاصيل أنيقة، مع تجهيزات متكاملة ليوم لا يُنسى.",
    tag: "💍 باقة خطوبة",
    guests: "حتى 120 ضيفاً",
    priceLabel: "باقات التصوير تبدأ من",
    price: "60,000 ج.م",
    oldPrice: "75,000 ج.م",
    priceNote: "للباقة / ساعتان",
    features: [
      { label: "تجهيز مكان الاحتفال", icon: CelebrationBurstIcon },
      { label: "كوشة وديكور زهور", icon: BookmarkHeartIcon },
      { label: "تورته عيد ميلاد", icon: FaCakeCandles },
      { label: "جلسة تصوير احترافية", icon: FaCamera },
    ],
  },
  {
    id: "lahzat-farah",
    logo: "/images/3-6.png",
    title: "باقة لحظات فرح",
    description: "خلّي يوم ميلادك مليان فرح مع تجهيزات مميزة وديكور يضيف أجواء احتفالية لا تُنسى.",
    tag: "🎉 للاحتفالات الصغيرة",
    guests: "حتى 120 ضيفاً",
    priceLabel: "باقات التصوير تبدأ من",
    price: "60,000 ج.م",
    oldPrice: "75,000 ج.م",
    priceNote: "للباقة / ساعتان",
    features: [
      { label: "ديكور بالونات وثيم مخصص", icon: BalloonHeartIcon },
      { label: "تورته عيد ميلاد", icon: FaCakeCandles },
      { label: "ضيافة ومشروبات", icon: FaUtensils },
      { label: "تصوير مميز", icon: FaCamera },
    ],
  },
];

function PackageCard({ item, className = "" }) {
  return (
    <article className={`flex min-h-[480px] flex-col gap-4 rounded-3xl border border-[#E8E6E6] bg-white p-4 shadow-[0_10px_30px_rgba(32,24,26,0.08)] 2xl:h-[480px] ${className}`}>
      <div dir="rtl" className="flex items-start justify-between gap-3">
        <div className="flex h-[60px] w-[60px] shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white">
          <img src={item.logo} alt="" loading="lazy" className="h-full w-full object-contain" />
        </div>
        {item.discount && (
          <span className="flex h-10 w-[83px] items-center justify-center rounded-[23px] bg-[#A65D69] px-4 text-[10px] font-semibold text-white">
            {item.discount}
          </span>
        )}
      </div>

      <div dir="rtl" className="-mt-1">
        <h3 className="text-base font-bold leading-6 text-[#292323]">{item.title}</h3>
        <p className="mt-1 min-h-10 text-xs leading-5 text-[#85808A]">{item.description}</p>
      </div>

      <div dir="rtl" className="flex flex-wrap items-center gap-2 select-none">
        <span
          className={`inline-flex h-10 items-center justify-center gap-1.5 whitespace-nowrap rounded-[23px] px-4 text-[10px] ${item.discount ? "w-[95px]" : ""}`}
          style={{
            display: "inline-flex",
            height: 40,
            width: item.discount ? 95 : "fit-content",
            flex: "none",
            alignItems: "center",
            justifyContent: "center",
            gap: 6,
            paddingInline: 16,
            borderRadius: 9999,
            whiteSpace: "nowrap",
            textAlign: "center",
            lineHeight: 1,
            boxSizing: "border-box",
            backgroundColor: "rgba(166, 93, 105, 0.12)",
            color: "#292323",
          }}
        >
          {item.tag}
        </span>
        <span
          dir="rtl"
          className="inline-flex h-10 w-[127px] flex-none items-center justify-center gap-1.5 whitespace-nowrap rounded-full px-3 text-[10px]"
          style={{
            display: "inline-flex",
            width: 127,
            height: 40,
            flex: "none",
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "center",
            gap: 6,
            paddingInline: 12,
            borderRadius: 9999,
            whiteSpace: "nowrap",
            boxSizing: "border-box",
            backgroundColor: "#1F1F1F",
            color: "#FFFFFF",
          }}
        >
          <FiUsers aria-hidden="true" className="h-4 w-4 shrink-0" style={{ width: 16, height: 16, flexShrink: 0 }} />
          {item.guests}
        </span>
      </div>

      <div dir="rtl" className="border-t border-[#E9E5E6] pt-3">
        <h4 className="mb-2 flex items-center gap-1.5 text-sm font-semibold leading-6 text-[#A65D69]">
          <SparklesIcon size={20} className="h-5 w-5 shrink-0" />
          تشمل الباقة:
        </h4>
        <ul className="grid grid-cols-1 gap-2 select-none sm:grid-cols-2">
          {item.features.map(({ label, icon: Icon }) => (
            <li
              key={label}
              className="flex h-9 w-full min-w-0 max-w-[245.333px] items-center gap-1 rounded-full p-2 text-[10px] text-[#77717A]"
              style={{ backgroundColor: "rgba(166, 93, 105, 0.12)" }}
            >
              <Icon aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-[#A65D69]" />
              <span className="truncate">{label}</span>
            </li>
          ))}
        </ul>
      </div>

      <div dir="rtl" className="mt-auto flex items-end justify-between gap-3 border-t border-[#E9E5E6] pt-3">
        <div>
          <p className="h-4 whitespace-nowrap text-[10px] leading-4 text-[#85808A]">{item.priceLabel}</p>
          <div className="flex items-center gap-1.5">
            <p className="text-sm font-bold leading-5 text-[#292323]">{item.price}</p>
            {item.oldPrice && <p className="text-[10px] leading-4 text-[#85808A] line-through">{item.oldPrice}</p>}
          </div>
          <p className="text-[10px] leading-4 text-[#85808A]">{item.priceNote}</p>
        </div>
        <a href={`#${item.id}`} className="flex h-10 shrink-0 items-center justify-center rounded-full bg-[#A65D69] px-5 text-xs text-white transition hover:bg-[#944B57]">
          عرض الباقة
        </a>
      </div>
    </article>
  );
}

function PackagesSection() {
  return (
    <SectionFrame
      id="packages"
      className="relative isolate packages-section"
      paddingClassName="px-5 py-16 md:px-10 lg:px-16 2xl:py-20"
      containerClassName="max-w-[1640px]"
    >
      <img
        src="/images/ellipse-8.png"
        alt=""
        aria-hidden="true"
        className="packages-ellipse pointer-events-none absolute left-0 top-1/2 z-0 h-[850px] w-[348px] -translate-y-1/2 object-fill opacity-25 sm:h-[980px] sm:w-[401px] lg:h-[1100px] lg:w-[450px] lg:opacity-30"
      />

      <div className="relative z-10">
      <div className="mb-6 flex flex-col items-center gap-4 text-center lg:mb-10 lg:flex-row lg:items-start lg:justify-between lg:text-right">
        <div dir="rtl" className="flex flex-col items-center gap-1 lg:items-start">
          <h2 id="packages-title" className="text-2xl font-bold leading-10 text-[#292323] sm:text-3xl">
            باقات جاهزة لمناسبات استثنائية
          </h2>
          <p className="text-sm leading-6 text-[#85808A]">
            اختر من باقات تجمع لك الخدمات التي تحتاجها، واستمتع بتجربة تخطيط أسهل مع خيارات تناسبك.
          </p>
        </div>
        <a href="#all-packages" className="flex h-10 items-center justify-center self-center rounded-full border border-[#A65D69] px-5 text-xs text-[#A65D69] transition hover:bg-[#A65D69] hover:text-white lg:self-start">
          استكشف جميع الباقات
        </a>
      </div>

      <div className="mx-auto grid grid-cols-1 gap-4 md:grid-cols-2 2xl:max-w-[1624px] 2xl:grid-cols-3">
        {packages.map((item, index) => (
          <PackageCard key={item.id} item={item} className={index === packages.length - 1 ? "md:col-span-2 2xl:col-span-1" : ""} />
        ))}
      </div>
      </div>
    </SectionFrame>
  );
}

export default PackagesSection;
