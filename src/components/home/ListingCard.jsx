import { useEffect, useRef, useState } from "react";
import { FiHeart, FiMapPin, FiStar, FiUsers } from "react-icons/fi";

function ListingGallery({ images, title, category, initialImageIndex = 0, isFavorite, onFavoriteToggle }) {
  const galleryRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(initialImageIndex);

  useEffect(() => {
    const gallery = galleryRef.current;
    if (!gallery) return;

    gallery.scrollLeft = initialImageIndex * gallery.clientWidth;
    setActiveIndex(initialImageIndex);
  }, [initialImageIndex]);

  function handleScroll() {
    const gallery = galleryRef.current;
    if (!gallery || !gallery.clientWidth) return;
    setActiveIndex(Math.round(gallery.scrollLeft / gallery.clientWidth));
  }

  function showImage(index) {
    const gallery = galleryRef.current;
    if (!gallery) return;

    gallery.scrollTo({ left: index * gallery.clientWidth, behavior: "smooth" });
  }

  return (
    <div className="relative h-[220px] w-full shrink-0 overflow-hidden rounded-[20px] sm:h-[250px] lg:h-[260px] 2xl:h-[300px]">
      <div
        ref={galleryRef}
        dir="ltr"
        aria-label={`صور ${title}`}
        aria-roledescription="carousel"
        onScroll={handleScroll}
        className="flex h-full w-full snap-x snap-mandatory overflow-x-auto scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {images.map((image, index) => (
          <div key={`${image.src}-${index}`} className="h-full w-full shrink-0 snap-start">
            <img
              src={image.src}
              alt={image.alt || title}
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
        ))}
      </div>

      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/10" />

      <button
        type="button"
        aria-label={isFavorite ? "إزالة من المفضلة" : "إضافة إلى المفضلة"}
        aria-pressed={isFavorite}
        onClick={onFavoriteToggle}
        className="absolute left-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#A65D69] shadow-sm transition hover:scale-105"
      >
        <FiHeart aria-hidden="true" className={`h-4 w-4 ${isFavorite ? "fill-[#A65D69]" : ""}`} />
      </button>

      <span className="absolute right-3 top-3 flex h-[29px] w-fit min-w-[90px] max-w-[160px] items-center justify-center whitespace-nowrap rounded-[23px] bg-white/95 px-[10px] text-[10px] font-bold leading-[13px] text-[#292323] shadow-sm">
        {category}
      </span>

      <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-1 rounded-full bg-black/35 px-2 py-1">
        {images.map((image, index) => (
          <button
            key={`${image.src}-dot-${index}`}
            type="button"
            aria-label={`عرض الصورة ${index + 1}`}
            aria-current={activeIndex === index}
            onClick={() => showImage(index)}
            className={`h-1.5 rounded-full transition-all ${activeIndex === index ? "w-2.5 bg-white" : "w-1.5 bg-white/65 hover:bg-white"}`}
          />
        ))}
      </div>
    </div>
  );
}

function ListingCard({ listing, className = "" }) {
  const [isFavorite, setIsFavorite] = useState(false);

  return (
    <article className={`flex min-h-[440px] flex-col gap-4 rounded-3xl border border-[#E8E6E6] bg-white p-4 sm:min-h-[470px] lg:min-h-[480px] 2xl:min-h-[520px] ${className}`}>
      <ListingGallery
        images={listing.images}
        title={listing.title}
        category={listing.category}
        initialImageIndex={listing.initialImageIndex}
        isFavorite={isFavorite}
        onFavoriteToggle={() => setIsFavorite((favorite) => !favorite)}
      />

      <div dir="rtl" className="flex min-h-[172px] flex-1 flex-col gap-0">
        <div>
          <h3 className="truncate text-base font-bold leading-6 text-[#292323] sm:text-lg">
            {listing.title}
          </h3>
          <p className="mt-1 h-5 max-w-[408px] truncate text-xs leading-5 text-[#85808A]">
            {listing.description}
          </p>
        </div>

        <div className="mt-2 grid w-full grid-cols-[1.25fr_1fr_1.25fr] items-center border-b border-[#E9E5E6] pb-2 text-[10px] font-medium leading-5 text-[#77717A] lg:grid-cols-[1.5fr_1fr_1fr] lg:text-xs">
          <span className="flex min-w-0 items-center justify-center gap-1 px-1">
            <FiMapPin aria-hidden="true" className="h-3 w-3 shrink-0 text-[#A65D69]" />
            <span className="truncate">{listing.location}</span>
          </span>
          <span className="flex min-w-0 items-center justify-center gap-1 whitespace-nowrap border-r border-[#E9E5E6] px-1">
            <FiUsers aria-hidden="true" className="h-3 w-3 shrink-0 text-[#A65D69]" />
            <span className="min-w-0 truncate">{listing.capacity}</span>
          </span>
          <span className="flex min-w-0 items-center justify-center gap-1 whitespace-nowrap border-r border-[#E9E5E6] px-1">
            <FiStar aria-hidden="true" className="h-3 w-3 shrink-0 text-[#A65D69]" />
            <span>{listing.rating}</span>
            <span className="min-w-0 truncate">({listing.reviewCount} تقييم)</span>
          </span>
        </div>

        <div className="relative mt-auto -translate-y-3 flex items-center justify-between gap-3">
          <div className="text-right">
            {listing.priceLabel && (
              <p
                className="h-4 whitespace-nowrap text-[10px] leading-4 text-[#85808A]"
                style={listing.priceLabelWidth ? { width: `${listing.priceLabelWidth}px` } : undefined}
              >
                {listing.priceLabel}
              </p>
            )}
            <p className="text-sm font-bold leading-5 text-[#292323]">{listing.price}</p>
            <p className="text-[10px] leading-4 text-[#85808A]">{listing.priceNote}</p>
          </div>
          <a
            href={listing.href}
            className="flex h-10 min-h-10 w-[120px] min-w-[120px] flex-none items-center justify-center rounded-[40px] bg-[#A65D69] px-3 text-xs text-white transition hover:bg-[#944B57] sm:h-12 sm:min-h-12 sm:w-[141px] sm:min-w-[141px] sm:px-6 sm:text-sm"
          >
            <span className="whitespace-nowrap">عرض التفاصيل</span>
          </a>
        </div>
      </div>
    </article>
  );
}

export default ListingCard;
