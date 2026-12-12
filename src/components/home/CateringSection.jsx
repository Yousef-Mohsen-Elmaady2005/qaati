import { useState } from "react";
import SectionFrame from "./SectionFrame";
import ListingCard from "./ListingCard";

const galleryImages = [
  { src: "/images/1-4.jpg", alt: "مطعم بإطلالة بانورامية وأجواء راقية" },
  { src: "/images/2-4.jpg", alt: "جلسة عشاء في مطعم بإضاءة دافئة" },
  { src: "/images/3-4.jpg", alt: "طاولات مطعم بتصميم عصري" },
];

const galleryOrders = [0, 1, 2].map((startIndex) => [
  ...galleryImages.slice(startIndex),
  ...galleryImages.slice(0, startIndex),
]);

const cateringListings = [
  {
    id: "the-garden",
    title: "مطعم ذا جاردن",
    category: "مناسب للمناسبات",
    description: "تجربة طعام مميزة وسط أجواء راقية ومساحات مفتوحة، مناسبة لأعياد الميلاد والاحتفالات.",
    location: "التجمع الخامس، القاهرة الجديدة",
    capacity: "حتى 80 ضيف",
    rating: "4.5",
    reviewCount: 128,
    priceLabel: "باقات المناسبات تبدأ من",
    priceLabelWidth: 114,
    price: "18,000 ج.م",
    priceNote: "للفرد — حتى 20 شخصًا",
    href: "#the-garden",
    images: galleryOrders[0],
    initialImageIndex: 0,
  },
  {
    id: "oakred",
    title: "مطعم أوكريد",
    category: "غرفة خاصة مغلقة",
    description: "مطعم أنيق يقدم أشهى الأطباق الشرقية مع إمكانية تخصيص مساحة للاحتفال.",
    location: "الشيخ زايد، الجيزة",
    capacity: "حتى 50 ضيف",
    rating: "4.5",
    reviewCount: 128,
    priceLabel: "باقات المناسبات تبدأ من",
    priceLabelWidth: 114,
    price: "18,000 ج.م",
    priceNote: "للفرد — حتى 15 شخصًا",
    href: "#oakred",
    images: galleryOrders[1],
    initialImageIndex: 0,
  },
  {
    id: "cafe-bloom",
    title: "كافيه بلوم",
    category: "مناسب لأعياد الميلاد",
    description: "كافيه بتصميم عصري وجلسات مريحة، مثالي للتجمعات والاحتفالات الصغيرة.",
    location: "التجمع الخامس، القاهرة الجديدة",
    capacity: "حتى 35 ضيف",
    rating: "4.5",
    reviewCount: 128,
    priceLabel: "باقات الاحتفالات تبدأ من",
    priceLabelWidth: 114,
    price: "18,000 ج.م",
    priceNote: "للمجموعة — حتى 15 شخصًا",
    href: "#cafe-bloom",
    images: galleryOrders[2],
    initialImageIndex: 0,
  },
];

const filters = [
  { id: "all", label: "جميع الباقات" },
  { id: "buffets", label: "بوفيهات" },
  { id: "food", label: "قوائم طعام" },
  { id: "drinks", label: "مشروبات" },
];

function CateringSection() {
  const [activeFilter, setActiveFilter] = useState("all");

  return (
    <SectionFrame
      id="catering"
      className="relative isolate overflow-hidden bg-[#681E30] text-white"
      paddingClassName="px-5 py-16 md:px-10 lg:px-16 2xl:pt-[112px] 2xl:pb-[104px]"
      containerClassName="max-w-[1640px]"
    >
      <img
        src="/images/5-4.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover opacity-70 [filter:hue-rotate(315deg)_saturate(0.52)]"
      />

      <div className="relative z-10">
        <div className="mb-6 flex flex-col items-center gap-5 text-center lg:flex-row lg:items-start lg:justify-between lg:text-right 2xl:mb-10">
          <div dir="rtl" className="flex w-full flex-col items-center gap-3 lg:w-auto lg:items-start">
            <div className="flex flex-col items-center gap-1 lg:items-start">
              <h2 id="catering-title" className="text-2xl font-bold leading-10 sm:text-3xl 2xl:h-12 2xl:w-[597px] 2xl:text-2xl 2xl:leading-[48px]">
                ضيافة تليق بكل مناسبة
              </h2>
              <p className="max-w-[597px] text-sm leading-6 text-white/80 2xl:h-6">
                اختر من قوائم الطعام والبوفيهات والمشروبات التي تناسب عدد ضيوفك وطبيعة مناسبتك.
              </p>
            </div>

            <div className="flex max-w-full flex-wrap items-center justify-center gap-2 lg:justify-start" role="group" aria-label="تصفية خيارات الضيافة">
              {filters.map((filter) => {
                const isActive = activeFilter === filter.id;

                return (
                  <button
                    key={filter.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveFilter(filter.id)}
                    className={`flex h-10 items-center justify-center rounded-[30px] border px-5 text-xs transition ${
                      isActive
                        ? "border-white bg-white text-[#681E30]"
                        : "border-white/55 bg-white/5 text-white hover:bg-white/15"
                    }`}
                  >
                    <span className="whitespace-nowrap">{filter.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <a
            href="#hospitality-options"
            className="flex h-10 shrink-0 items-center justify-center self-center rounded-full border border-white/60 px-5 text-xs text-white transition hover:bg-white/15 lg:self-start"
          >
            اكتشف خيارات الضيافة
          </a>
        </div>

        <div className="mx-auto grid grid-cols-1 gap-4 md:grid-cols-2 2xl:max-w-[1624px] 2xl:grid-cols-3">
          {cateringListings.map((listing, index) => (
            <ListingCard
              key={listing.id}
              listing={listing}
              className={index === cateringListings.length - 1 ? "md:col-span-2 2xl:col-span-1" : ""}
            />
          ))}
        </div>
      </div>
    </SectionFrame>
  );
}

export default CateringSection;
