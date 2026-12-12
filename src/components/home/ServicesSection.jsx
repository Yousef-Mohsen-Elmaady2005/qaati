import SectionFrame from "./SectionFrame";
import { FiCamera, FiCoffee } from "react-icons/fi";
import { FaHotel } from "react-icons/fa";
import { MdHive } from "react-icons/md";
import ServiceCard from "./ServiceCard";

const topRowServices = [
  {
    image: "/images/1.jpg",
    imageAlt: "قاعة مناسبات مزينة لاستقبال الضيوف",
    icon: FaHotel,
    title: "القاعات والشاليهات",
    description: "أماكن مميزة تناسب مختلف المناسبات، من الأفراح الكبيرة إلى الاجتماعات الخاصة.",
    href: "#venues",
  },
  {
    image: "/images/2.png",
    imageAlt: "كاميرا وصور توثق لحظات المناسبات",
    icon: FiCamera,
    title: "استوديوهات التصوير",
    description: "خدمات تصوير توثق أجمل لحظاتك بإبداع واحترافية.",
    href: "#photography",
  },
];

const bottomRowServices = [
  {
    image: "/images/3.png",
    imageAlt: "مطعم وكافيه بإضاءة ونوافذ واسعة",
    icon: FiCoffee,
    title: "المطاعم والكافيهات",
    description: "خيارات ضيافة لألذ الأذواق.",
    href: "#catering",
  },
  {
    image: "/images/4.png",
    imageAlt: "تنسيق زهور وديكور لحفل مناسبة",
    icon: MdHive,
    title: "الزهور والديكور",
    description: "ديكورات وتنسيقات زهور لمناسبتك الخاصة.",
    href: "#services",
  },
];

function ProviderCallout() {
  return (
    <article id="provider-signup" className="relative flex h-[320px] flex-col items-center justify-center overflow-hidden rounded-3xl bg-[#A65D69] p-6 text-center text-white sm:h-[360px] md:col-span-2 xl:col-span-1 2xl:h-[400px]">
      <img
        src="/images/Vector.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-0 h-auto w-full"
      />
      <img
        src="/images/+1.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-0 h-auto w-full"
      />
      <img
        src="/images/Vector (1).png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-auto w-full"
      />
      <img
        src="/images/+2.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-auto w-full"
      />
      <div dir="rtl" className="relative z-10 flex w-full flex-col items-center">
        <h3 className="w-full text-2xl font-bold leading-10 2xl:h-12 2xl:w-[412px] 2xl:leading-[48px]">
          هل تمتلك خدمة تريد عرضها؟
        </h3>
        <p className="mt-1 w-full text-sm leading-6 text-white/85 2xl:h-6 2xl:w-[412px]">
          انضم إلى مئات المزودين وابدأ في استقبال الحجوزات اليوم.
        </p>
        <a
          href="#provider-signup"
          className="mt-6 flex h-12 w-[153px] items-center justify-center gap-2 rounded-full bg-white px-[30px] text-sm text-[#292323] transition hover:bg-white/90"
        >
          <span className="whitespace-nowrap">سجل معنا الآن</span>
        </a>
      </div>
    </article>
  );
}

function ServicesSection() {
  return (
    <SectionFrame
      id="services"
      paddingClassName="px-5 pt-20 pb-16 md:px-10 lg:px-16 2xl:pt-[160px]"
      containerClassName="max-w-[1640px]"
    >
      <div className="flex flex-col items-center gap-1 text-center 2xl:items-start 2xl:text-right">
        <h2 id="services-title" className="w-full text-2xl font-bold leading-10 sm:text-3xl 2xl:h-12 2xl:w-[453px] 2xl:text-2xl 2xl:leading-[48px]">
          كل خدمات مناسبتك في <span className="text-[#a65d69]">مكان واحد</span>
        </h2>
        <p className="w-full text-sm leading-6 text-[#77717a] sm:text-base 2xl:h-6 2xl:w-[560px] 2xl:text-sm">
          اكتشف مجموعة متنوعة من الخدمات التي تساعدك على تجهيز مناسبتك كما تتخيلها.
        </p>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-[918fr_706fr]">
        {topRowServices.map((service) => (
          <ServiceCard key={service.title} {...service} />
        ))}
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-[608fr_540fr_460fr]">
        {bottomRowServices.map((service) => (
          <ServiceCard key={service.title} {...service} />
        ))}
        <ProviderCallout />
      </div>
    </SectionFrame>
  );
}

export default ServicesSection;

