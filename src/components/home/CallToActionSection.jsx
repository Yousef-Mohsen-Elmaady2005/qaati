import SectionFrame from "./SectionFrame";

function DecorFlowerIcon({ className }) {
  return (
    <svg aria-hidden="true" className={className} viewBox="0 0 24 24" fill="currentColor">
      <circle cx="12" cy="5.2" r="4.5" />
      <circle cx="18.5" cy="9.7" r="4.5" />
      <circle cx="16" cy="17.1" r="4.5" />
      <circle cx="8" cy="17.1" r="4.5" />
      <circle cx="5.5" cy="9.7" r="4.5" />
      <circle cx="12" cy="11" r="2.2" fill="white" />
    </svg>
  );
}

function HospitalityIcon({ className }) {
  return (
    <svg aria-hidden="true" className={className} viewBox="0 0 48 32" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 2v8M9 2v8M13 2v8M5 11h8v3a4 4 0 0 1-4 4v12M9 18v12" />
      <circle cx="25" cy="16" r="10" />
      <circle cx="25" cy="16" r="7" />
      <path d="M39 2c-2 4-3 8-3 12h6c0-4-1-8-3-12ZM39 14v16" />
    </svg>
  );
}

function ServicePill({ children, icon: Icon, className = "" }) {
  return (
    <span className={`planning-service-pill ${className}`}>
      <Icon aria-hidden="true" className="planning-service-icon text-[#A65D69]" />
      {children}
    </span>
  );
}

function FloatingImage({ src, alt, className = "" }) {
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      className={`planning-photo ${className}`}
    />
  );
}

function FloatingSticker({ src, className = "" }) {
  return (
    <div className={`planning-sticker ${className}`}>
      <img
        src={src}
        alt=""
        aria-hidden="true"
        loading="lazy"
      />
    </div>
  );
}

function CallToActionSection() {
  return (
    <SectionFrame
      id="planning"
      className="planning-section"
      paddingClassName=""
      containerClassName="max-w-[1640px]"
    >
      <img
        src="/images/Ellipse 9.png"
        alt=""
        aria-hidden="true"
        className="planning-ellipse-right"
      />
      <div className="planning-card">
        <img
          src="/images/Pattern Top.png"
          alt=""
          aria-hidden="true"
          className="planning-pattern planning-pattern-top"
        />
        <img
          src="/images/Pattern Bot.png"
          alt=""
          aria-hidden="true"
          className="planning-pattern planning-pattern-bottom"
        />

        <div dir="rtl" className="planning-copy">
          <h2>
            مناسبتك تفاصيلها
            <span className="block text-[#CD7B88]">على ذوقك</span>
          </h2>
          <p>
            اختر الخدمات المناسبة لك من عدة مزودين، واجمعها في باقة{" "}
            <span className="planning-copy-break">واحدة تناسب احتياجاتك وميزانيتك.</span>
          </p>
          <a
            href="#hero"
            className="planning-button"
          >
            ابدأ تجهيز مناسباتك
          </a>
        </div>

        <div aria-label="أفكار لتجهيز مناسبتك" className="planning-gallery">
          <FloatingImage src="/images/1-7.jpg" alt="قاعة مجهزة لحفل زفاف" className="planning-photo-one" />
          <FloatingImage src="/images/2-7.jpg" alt="مدخل مناسبة مزين بالزهور" className="planning-photo-two" />
          <FloatingImage src="/images/3-7.jpg" alt="قاعة احتفالات مزينة" className="planning-photo-three" />

          <ServicePill
            icon={DecorFlowerIcon}
            className="planning-decor-pill"
          >
            الديكور
          </ServicePill>
          <ServicePill
            icon={HospitalityIcon}
            className="planning-hospitality-pill"
          >
            الضيافة
          </ServicePill>

          <FloatingSticker src="/images/4-7.png" className="planning-sticker-four" />
          <FloatingSticker src="/images/5-7.png" className="planning-sticker-five" />
        </div>
      </div>
    </SectionFrame>
  );
}

export default CallToActionSection;
