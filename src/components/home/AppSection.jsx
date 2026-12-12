const imagePath = "/images/";

function AppSection() {
  return (
    <section
      id="app-promo"
      aria-labelledby="app-promo-title"
      className="px-4 py-8 min-[380px]:px-5 sm:px-8 sm:py-12 xl:px-10 xl:py-16"
    >
      <div className="mx-auto w-full max-w-[1640px]">
        <div className="relative isolate grid grid-cols-1 items-center overflow-hidden rounded-[24px] bg-[linear-gradient(108deg,#a35b68_0%,#792a3a_53%,#4b111c_100%)] text-white [direction:ltr] sm:rounded-[30px] xl:aspect-[1640/586] xl:grid-cols-2">
          <img
            className="pointer-events-none absolute inset-0 z-0 h-full w-full object-fill opacity-[0.55]"
            src={`${imagePath}Line.png`}
            alt=""
            aria-hidden="true"
          />

          <div dir="rtl" className="relative z-20 row-start-1 mx-auto w-[min(calc(100%_-_32px),620px)] pt-8 text-center min-[380px]:w-[min(calc(100%_-_40px),620px)] min-[380px]:pt-10 xl:col-start-2 xl:row-start-1 xl:w-[min(calc(100%_-_48px),621px)] xl:pt-0 xl:text-right">
            <h2
              id="app-promo-title"
              className="m-0 text-[clamp(26px,6vw,38px)] font-bold leading-[1.35] xl:text-[clamp(30px,2.2vw,38px)]"
            >
              كل تفاصيل مناسبتك معاك في <br className="hidden lg:block" />أي وقت
            </h2>
            <p className="mt-4 mb-0 text-[clamp(15px,2.5vw,18px)] leading-[1.65] text-white/90 min-[380px]:mt-[18px] xl:text-[17px]">
              اكتشف الخدمات، تابع حجوزاتك، واطّلع على مستجدات مناسبتك بسهولة من
              خلال تطبيقنا.
            </p>
            <div
              className="mt-5 flex flex-wrap justify-center gap-[10px] xl:justify-start"
              aria-label="تحميل التطبيق"
            >
              <a
                href="#app-promo"
                aria-label="تحميل التطبيق من App Store"
                className="block h-10 w-[120px] overflow-hidden rounded-md border border-white/20"
              >
                <img
                  className="block h-full w-full object-cover"
                  src={`${imagePath}Store download button.png`}
                  alt="Download on the App Store"
                />
              </a>
              <a
                href="#app-promo"
                aria-label="تحميل التطبيق من Google Play"
                className="block h-10 w-[120px] overflow-hidden rounded-md border border-white/20"
              >
                <img
                  className="block h-full w-full object-cover"
                  src={`${imagePath}Store download button (1).png`}
                  alt="Get it on Google Play"
                />
              </a>
            </div>
          </div>

          <div className="relative z-10 row-start-2 mx-auto mt-6 h-[clamp(300px,95vw,380px)] w-full max-w-[440px] overflow-hidden sm:mt-7 sm:h-[min(72vw,460px)] sm:max-w-[560px] md:h-[min(58vw,500px)] xl:absolute xl:inset-0 xl:row-start-1 xl:m-0 xl:h-full xl:max-w-none xl:w-full">
            <img
              className="absolute top-0 left-0 h-auto w-full max-w-none sm:top-0 sm:left-[17.5%] sm:w-[65%] md:left-[18%] md:w-[64%] xl:top-[10%] xl:left-[9%] xl:w-[40%]"
              src={`${imagePath}phone.png`}
              alt=""
              aria-hidden="true"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default AppSection;
