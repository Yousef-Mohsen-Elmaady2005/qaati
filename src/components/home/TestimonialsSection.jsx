import "./jquery-setup";
import { useEffect, useRef, useState } from "react";
import $ from "jquery";
import "owl.carousel/dist/assets/owl.carousel.css";
import { BiSolidQuoteAltRight } from "react-icons/bi";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

const testimonials = [
  {
    id: 1,
    image: "/images/1-9.jpg",
    quote:
      "التجربة كانت جميلة جدًا! قدرت ألاقي القاعة والمصور والديكور في مكان واحد، وده وفر عليّا وقت ومجهود كبير. كل حاجة كانت منظمة وسهلة.",
    name: "أحمد عمرو",
    event: "حفل زفاف — القاهرة",
  },
  {
    id: 2,
    image: "/images/2-9.jpg",
    quote:
      "التجربة كانت جميلة جدًا! قدرت ألاقي القاعة والمصور والديكور في مكان واحد، وده وفر عليّا وقت ومجهود كبير. كل حاجة كانت منظمة وسهلة.",
    name: "أحمد عمرو",
    event: "حفل زفاف — القاهرة",
  },
  {
    id: 3,
    image: "/images/3-9.png",
    quote:
      "التجربة كانت جميلة جدًا! قدرت ألاقي القاعة والمصور والديكور في مكان واحد، وده وفر عليّا وقت ومجهود كبير. كل حاجة كانت منظمة وسهلة.",
    name: "أحمد عمرو",
    event: "حفل زفاف — القاهرة",
  },
  
];

function Photo({ item, className }) {
  return (
    <div className={`shrink-0 overflow-hidden rounded-3xl ${className}`}>
      <img
        src={item.image}
        alt={`صورة ${item.name}`}
        loading="lazy"
        className="h-full w-full object-cover"
      />
    </div>
  );
}

function ReviewCard({ item }) {
  return (
    <article
      className="flex min-h-[250px] min-w-0 flex-1 flex-col justify-between rounded-3xl border border-[#EEE9EB] bg-white p-5 text-right sm:min-h-[340px] sm:p-6 xl:min-h-[380px] xl:px-8 xl:py-7 2xl:min-h-[426px]"
      dir="rtl"
    >
      <BiSolidQuoteAltRight aria-hidden="true" className="h-8 w-8 rotate-180 text-[#A65D69]" />
      <p className="my-auto py-4 text-[15px] leading-7 text-[#73717A] sm:py-5 sm:text-base sm:leading-8 xl:text-[19px] xl:leading-[1.8] 2xl:text-[20px]">
        “{item.quote}”
      </p>
      <footer>
        <h3 className="m-0 text-lg font-semibold leading-7 text-[#A65D69] sm:text-xl sm:leading-8">
          {item.name}
        </h3>
        <p className="m-0 text-sm leading-4 text-[#77717A]">{item.event}</p>
      </footer>
    </article>
  );
}

function TestimonialsSection() {
  const carouselRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const $carousel = $(carouselRef.current);
    const handleChanged = (event) => {
      if (event.item && event.relatedTarget) {
        setActiveIndex(event.relatedTarget.relative(event.item.index));
      }
    };

    $carousel.on("changed.owl.carousel", handleChanged);
    $carousel.owlCarousel({
      items: 1,
      loop: true,
      rtl: true,
      margin: 0,
      nav: false,
      dots: false,
      smartSpeed: 800,
      mouseDrag: true,
    });

    return () => {
      $carousel.off("changed.owl.carousel", handleChanged);
      $carousel.trigger("destroy.owl.carousel");
    };
  }, []);

  return (
    <section
      id="testimonials"
      className="overflow-hidden bg-white px-4 py-12 sm:px-6 sm:py-14 md:px-10 md:py-16 lg:px-16 2xl:py-20"
    >
      <div className="mx-auto max-w-[1640px]">
        <div dir="ltr" className="mb-7 flex items-start justify-between gap-3 sm:mb-10 sm:gap-6">
          <div className="flex shrink-0 items-center gap-2" dir="ltr">
            <button
              type="button"
              aria-label="التجربة السابقة"
              onClick={() => $(carouselRef.current).trigger("prev.owl.carousel")}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F5EAED] p-2 text-[#A65D69] transition-colors hover:bg-[#A65D69] hover:text-white sm:h-10 sm:w-10"
            >
              <FiChevronLeft aria-hidden="true" className="h-5 w-5" />
            </button>
            <button
              type="button"
              aria-label="التجربة التالية"
              onClick={() => $(carouselRef.current).trigger("next.owl.carousel")}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F5EAED] p-2 text-[#A65D69] transition-colors hover:bg-[#A65D69] hover:text-white sm:h-10 sm:w-10"
            >
              <FiChevronRight aria-hidden="true" className="h-5 w-5" />
            </button>
          </div>

          <header className="min-w-0 flex-1 text-right" dir="rtl">
            <h2 className="m-0 text-[19px] font-bold leading-7 text-[#292323] sm:text-[28px] sm:leading-[48px]">
              تجارب حقيقية.. وآراء تستحق الثقة
            </h2>
            <p className="m-0 text-[11px] leading-[1.7] text-[#85808A] sm:text-sm sm:leading-6">
              اكتشف تجارب عملائنا وآراءهم في الخدمات اللي اختاروها، وشوف إزاي
              كانت مناسباتهم مميزة بكل تفاصيلها.
            </p>
          </header>
        </div>

        <div dir="ltr" className="flex min-w-0 flex-col gap-3 xl:flex-row xl:items-stretch xl:gap-[10px]">
          <div className="order-2 flex shrink-0 justify-center gap-2 sm:gap-[10px] xl:order-1 xl:gap-[10px]">
            {[1, 2]
              .map((offset) => testimonials[(activeIndex + offset) % testimonials.length])
              .filter((item, index, items) => item && item.id !== testimonials[activeIndex]?.id && items.findIndex((candidate) => candidate?.id === item.id) === index)
              .map((item) => (
                <Photo
                  key={item.id}
                  item={item}
                  className="testimonial-thumb animate-[testimonial-thumb-in_450ms_ease-out_both] h-[140px] w-[calc((100vw-40px)/2)] max-w-[180px] sm:h-[190px] xl:h-[clamp(340px,30vw,426px)] xl:w-[clamp(120px,13vw,200px)]"
                />
              ))}
          </div>

          <div
            ref={carouselRef}
            dir="rtl"
            className="testimonials-owl owl-carousel order-1 min-w-0 xl:order-2 xl:flex-1"
          >
            {testimonials.map((item) => (
              <div
                key={item.id}
                dir="rtl"
                className="flex flex-col gap-3 sm:flex-row sm:gap-3 xl:gap-[10px]"
              >
                <Photo
                  item={item}
                  className="h-[250px] w-full sm:h-[340px] sm:w-[40%] sm:min-w-[200px] xl:h-[clamp(340px,30vw,426px)] 2xl:w-[446px]"
                />
                <ReviewCard item={item} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default TestimonialsSection;
