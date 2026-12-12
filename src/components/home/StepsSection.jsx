import SectionFrame from "./SectionFrame";

const steps = [
  {
    number: "01",
    title: "استكشف وقارن",
    description: "ابحث عن الخدمات وقارن بين الموردين والأسعار والتقييمات.",
    image: "/images/1-8.png",
    alt: "أيقونة البحث عن الخدمات",
  },
  {
    number: "02",
    title: "اختَر واحجز",
    description: "حدد الخدمات والتاريخ والتفاصيل وأكمل عملية الحجز والدفع.",
    image: "/images/2-8.png",
    alt: "أيقونة إتمام الحجز",
  },
  {
    number: "03",
    title: "تابع مناسبتك",
    description: "تابع الحجوزات والتجهيزات من حسابك حتى موعد المناسبة.",
    image: "/images/3-8.png",
    alt: "أيقونة متابعة المناسبة",
  },
];

function StepsSection() {
  return (
    <SectionFrame
      id="steps"
      className="relative isolate z-10 overflow-hidden bg-white"
      paddingClassName="px-5 py-16 md:px-10 lg:px-16 2xl:py-20"
      containerClassName="max-w-[1368px]"
    >
      <img
        src="/images/Ellipse 9.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-[-100px] z-0 h-[615px] w-[615px] max-w-none object-fill opacity-50"
      />
      <div className="relative z-10">
      <header className="mb-5 ml-auto w-full max-w-[548px] text-right" dir="rtl">
        <h2 className="m-0 text-2xl font-bold leading-9 sm:text-[28px] sm:leading-[48px]">
          مناسبتك تبدأ <span className="text-[#A65D69]">بثلاث خطوات</span> بسيطة
        </h2>
        <p className="m-0 text-sm leading-6 text-[#85808A]">
          كل اللي تحتاجه لتجهيز مناسبتك أصبح أسهل، من اكتشاف الخدمات إلى متابعة الحجز.
        </p>
      </header>

      <div>
        {steps.map((step) => (
          <article
            className="grid min-h-[88px] grid-cols-[44px_minmax(0,1fr)_64px] items-center justify-between gap-2.5 border-b border-[#EEE9EB] [direction:ltr] sm:min-h-24 sm:grid-cols-[60px_minmax(0,1fr)_72px] sm:gap-4 lg:grid-cols-[85px_minmax(0,473px)_85px]"
            key={step.number}
          >
            <span
              className="block whitespace-nowrap text-[34px] font-normal leading-none text-transparent [-webkit-text-stroke:1px_#0000004d] sm:text-[40px] lg:h-[71.48px] lg:w-[40.82px] lg:text-[64px] lg:leading-[71.48px]"
              aria-hidden="true"
            >
              {step.number}
            </span>
            <div className="ml-auto w-full max-w-[473px] text-right" dir="rtl">
              <h3 className="m-0 text-[17px] font-semibold leading-7 sm:text-xl sm:leading-8">
                {step.title}
              </h3>
              <p className="m-0 text-xs leading-[19px] text-[#85808A] sm:text-[13px] sm:leading-6">
                {step.description}
              </p>
            </div>
            <img
              className="block h-16 w-16 object-contain sm:h-[72px] sm:w-[72px] lg:h-[85px] lg:w-[85px]"
              src={step.image}
              alt={step.alt}
              loading="lazy"
            />
          </article>
        ))}
      </div>
      </div>
    </SectionFrame>
  );
}

export default StepsSection;
