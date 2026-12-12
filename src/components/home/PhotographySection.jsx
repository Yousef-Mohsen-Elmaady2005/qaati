import { useState } from "react";
import SectionFrame from "./SectionFrame";
import ListingCard from "./ListingCard";

const photographyImages = [
  { src: "/images/1-5.jpg", alt: "جلسة تصوير مناسبة في أجواء طبيعية" },
  { src: "/images/2-5.jpg", alt: "تصوير مناسبة بجوار الماء" },
  { src: "/images/3-5.jpg", alt: "تصوير احترافي لتفاصيل المناسبة" },
];

const galleryOrders = [0, 1, 2].map((startIndex) => [
  ...photographyImages.slice(startIndex),
  ...photographyImages.slice(0, startIndex),
]);

const photographers = [
  {
    id: "firm-studio",
    title: "فيرم ستوديو",
    category: "الاختيار الأول",
    description: "جلسات تصوير احترافية للحظات المميزة، بخيارات متنوعة تناسب تفاصيل مناسبتك.",
    location: "التجمع الخامس، القاهرة الجديدة",
    capacity: "150–300 ضيف",
    rating: "4.5",
    reviewCount: 128,
    priceLabel: "باقات التصوير تبدأ من",
    price: "18,000 ج.م",
    priceNote: "للباقة / ساعتان",
    href: "#firm-studio",
    images: galleryOrders[0],
    initialImageIndex: 0,
  },
  {
    id: "light-room",
    title: "لايت روم",
    category: "تصوير في موقع المناسبة",
    description: "نوثق أجمل لحظات مناسبتك بتصوير احترافي يلتقط التفاصيل والمشاعر بلقطات مميزة.",
    location: "المعادي، القاهرة",
    capacity: "150–300 ضيف",
    rating: "4.5",
    reviewCount: 128,
    priceLabel: "باقات تغطية المناسبات تبدأ من",
    price: "18,000 ج.م",
    priceNote: "للباقة / 4 ساعات",
    href: "#light-room",
    images: galleryOrders[1],
    initialImageIndex: 0,
  },
  {
    id: "baby-moments",
    title: "بيبي مومنتس",
    category: "مناسب لأعياد الميلاد",
    description: "جلسات تصوير عائلية بهيجة للأطفال والعائلات، مع خلفيات ملونة وذكريات تدوم.",
    location: "التجمع الخامس، القاهرة الجديدة",
    capacity: "150–300 ضيف",
    rating: "4.5",
    reviewCount: 128,
    priceLabel: "باقات التصوير تبدأ من",
    price: "18,000 ج.م",
    priceNote: "للباقة / 90 دقيقة",
    href: "#baby-moments",
    images: galleryOrders[2],
    initialImageIndex: 0,
  },
];

const filters = ["جميع الباقات", "التصوير الفوتوغرافي", "تصوير الفيديو", "التصوير الجوي"];

function PhotographySection() {
  const [activeFilter, setActiveFilter] = useState(filters[0]);

  return (
    <SectionFrame
      id="photography"
      className="relative isolate overflow-hidden bg-[radial-gradient(ellipse_at_100%_50%,rgba(239,220,230,0.5),transparent_42%)]"
      paddingClassName="px-5 py-16 md:px-10 lg:px-16 2xl:py-20"
      containerClassName="max-w-[1640px]"
    >
      <img
        src="/images/ellipse-7.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/2 z-0 h-[950px] w-[500px] -translate-y-1/2 object-fill opacity-20 sm:h-[1100px] sm:w-[579px] sm:opacity-25 lg:h-[1200px] lg:w-[632px] lg:opacity-30"
      />

      <div className="relative z-10">
      <div className="mb-6 flex flex-col items-center gap-5 text-center lg:flex-row lg:items-start lg:justify-between lg:text-right 2xl:mb-10">
        <div dir="rtl" className="flex w-full flex-col items-center gap-4 lg:w-auto lg:items-start">
          <div className="flex flex-col items-center gap-1 lg:items-start">
            <h2 id="photography-title" className="text-2xl font-bold leading-10 text-[#292323] sm:text-3xl 2xl:h-12 2xl:w-[570px] 2xl:text-2xl 2xl:leading-[48px]">
              لحظات تستحق أن <span className="text-[#A65D69]">تبقى</span>
            </h2>
            <p className="max-w-[570px] text-sm leading-6 text-[#85808A] 2xl:h-6">
              اكتشف استوديوهات التصوير وباقات الصور والفيديو التي توثّق أجمل تفاصيل مناسبتك.
            </p>
          </div>

          <div className="flex max-w-full flex-wrap items-center justify-center gap-2 lg:justify-start" role="group" aria-label="تصفية باقات التصوير">
            {filters.map((filter) => {
              const isActive = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveFilter(filter)}
                  className={`flex h-10 items-center justify-center rounded-[30px] border px-4 text-xs transition ${
                    isActive
                      ? "border-[#A65D69] bg-[#A65D69]/10 text-[#A65D69]"
                      : "border-[#E7E3E5] bg-white/70 text-[#85808A] hover:border-[#A65D69]/50"
                  }`}
                >
                  <span className="whitespace-nowrap">{filter}</span>
                </button>
              );
            })}
          </div>
        </div>

        <a
          href="#all-photographers"
          className="flex h-12 w-[180px] shrink-0 items-center justify-center self-center rounded-full border border-[#A65D69] px-8 text-xs text-[#A65D69] transition hover:bg-[#A65D69] hover:text-white lg:self-start"
        >
          عرض جميع المصورين
        </a>
      </div>

      <div className="mx-auto grid grid-cols-1 gap-4 md:grid-cols-2 2xl:max-w-[1624px] 2xl:grid-cols-3">
        {photographers.map((photographer, index) => (
          <ListingCard
            key={photographer.id}
            listing={photographer}
            className={index === photographers.length - 1 ? "md:col-span-2 2xl:col-span-1" : ""}
          />
        ))}
      </div>
      </div>
    </SectionFrame>
  );
}

export default PhotographySection;
