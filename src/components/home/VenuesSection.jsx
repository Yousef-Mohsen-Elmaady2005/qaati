import SectionFrame from "./SectionFrame";
import ListingCard from "./ListingCard";

const galleryImages = [
  { src: "/images/11.jpg", alt: "قاعة مناسبات بتجهيزات أنيقة" },
  { src: "/images/22.png", alt: "شاليه ساحلي مع مسبح وحديقة" },
  { src: "/images/33.png", alt: "قاعة فاخرة مجهزة للمناسبات" },
];

const galleryOrders = [0, 1, 2].map((startIndex) => [
  ...galleryImages.slice(startIndex),
  ...galleryImages.slice(0, startIndex),
]);

const venues = [
  {
    id: "rose-garden",
    title: "قاعة روز جاردن للمناسبات",
    category: "قاعة مناسبات",
    description: "قاعة أنيقة بتجهيزات متكاملة، إضاءة احترافية ومساحات مثالية لاحتفالك.",
    location: "التجمع الخامس، القاهرة الجديدة",
    capacity: "150–300 ضيف",
    rating: "4.5",
    reviewCount: 128,
    price: "18,000 ج.م",
    priceNote: "لكل حجز / 6 ساعات",
    href: "#rose-garden",
    images: galleryOrders[0],
    initialImageIndex: 0,
  },
  {
    id: "blue-bay",
    title: "شاليه بلو باي الساحلي",
    category: "شاليه",
    description: "شاليه بإطلالة ساحرة ومساحات مريحة، مناسب للتجمعات العائلية والاحتفالات.",
    location: "التجمع الخامس، القاهرة الجديدة",
    capacity: "150–300 ضيف",
    rating: "4.5",
    reviewCount: 128,
    price: "18,000 ج.م",
    priceNote: "لكل حجز / 6 ساعات",
    href: "#blue-bay",
    images: galleryOrders[1],
    initialImageIndex: 0,
  },
  {
    id: "afandar-royal",
    title: "قاعة الأفندار الملكية",
    category: "قاعة مناسبات",
    description: "قاعة فاخرة بتصميم راقٍ ومساحات واسعة تناسب أجمل لحظاتك.",
    location: "التجمع الخامس، القاهرة الجديدة",
    capacity: "150–300 ضيف",
    rating: "4.5",
    reviewCount: 128,
    price: "18,000 ج.م",
    priceNote: "لكل حجز / 6 ساعات",
    href: "#afandar-royal",
    images: galleryOrders[2],
    initialImageIndex: 0,
  },
];

function VenuesSection() {
  return (
    <SectionFrame
      id="venues"
      paddingClassName="px-5 pt-16 pb-16 md:px-10 lg:px-16 2xl:pt-20"
      containerClassName="max-w-[1640px]"
    >
      <div className="mb-6 flex flex-col items-center gap-4 text-center md:flex-row md:items-center md:justify-between md:text-right">
        <div dir="rtl" className="flex flex-col gap-1">
          <h2 id="venues-title" className="text-2xl font-bold leading-10 text-[#292323] sm:text-3xl">
            أماكن تستحق أجمل مناسباتك
          </h2>
          <p className="text-sm leading-6 text-[#85808A]">
            من القاعات الراقية إلى الشاليهات المميزة، اكتشف المكان المناسب لمناسبتك وميزانيتك.
          </p>
        </div>
        <a
          href="#all-venues"
          className="flex h-10 items-center justify-center rounded-full border border-[#A65D69] px-5 text-xs text-[#A65D69] transition hover:bg-[#A65D69] hover:text-white"
        >
          عرض جميع الأماكن
        </a>
      </div>

      <div className="mx-auto grid grid-cols-1 gap-4 md:grid-cols-2 2xl:max-w-[1624px] 2xl:grid-cols-3">
        {venues.map((venue) => (
          <ListingCard key={venue.id} listing={venue} />
        ))}
      </div>
    </SectionFrame>
  );
}

export default VenuesSection;
