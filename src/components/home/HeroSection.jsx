import HeroSearchForm from "./HeroSearchForm";
import Header from "./Header";

function HeroSection({ onSearch }) {
  return (
    <section id="hero" aria-label="البداية والبحث عن الخدمات" className="relative isolate flex min-h-[648px] items-center overflow-hidden px-5 py-24 md:min-h-screen md:px-10">
      <Header />
      <video
        className="absolute inset-0 -z-20 h-full w-full object-cover"
        src="/videos/hero-background.mp4"
        autoPlay
        muted
        loop
        playsInline
        aria-hidden="true"
      />
      <div className="absolute inset-0 -z-10 bg-black/55" aria-hidden="true" />
      <div className="mx-auto grid w-full max-w-[1640px] items-center justify-items-center gap-10 2xl:grid-cols-[696px_759px] 2xl:justify-items-stretch 2xl:justify-between 2xl:gap-0">
        <div className="w-full text-center text-white 2xl:h-[280px] 2xl:w-[696px] 2xl:translate-y-[5px] 2xl:space-y-3 2xl:text-right">
          <h1 className="text-4xl font-semibold leading-tight sm:text-5xl sm:leading-[1.35] 2xl:h-[188px] 2xl:w-[600px] 2xl:leading-[94px]">
            كل ما تحتاجه <span className="text-[#a65d69]">لمناسبتك</span>
            <br />في مكان واحد!
          </h1>
          <p className="text-base leading-7 text-white/90 sm:text-lg 2xl:h-[80px] 2xl:w-[696px] 2xl:leading-10">
            من الفكرة الأولى إلى أجمل التفاصيل، اكتشف خيارات تصنع من مناسبتك ذكرى لا تُنسى.
          </p>
        </div>
        <HeroSearchForm onSearch={onSearch} />
      </div>
    </section>
  );
}

export default HeroSection;
