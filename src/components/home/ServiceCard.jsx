function ServiceCard({ image, imageAlt, icon: Icon, title, description, href }) {
  return (
    <article className="group relative h-[320px] overflow-hidden rounded-3xl sm:h-[360px] 2xl:h-[400px]">
      <img
        src={image}
        alt={imageAlt}
        className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/20" />

      <div className="pointer-events-none absolute inset-0 text-white">
        <div className="absolute right-5 top-[16.42px] h-[92px] w-[92px]">
          <div
            aria-hidden="true"
            className="absolute inset-0 -translate-x-2 -translate-y-1 -rotate-12 rounded-2xl bg-[#A65D69]"
          />
          <div className="relative flex h-full w-full items-center justify-center gap-[10px] rounded-2xl border border-white/25 bg-[#FFFFFF33] p-[10px] shadow-[0_6px_12px_rgba(0,0,0,0.2)] backdrop-blur-sm">
            <Icon aria-hidden="true" className="h-9 w-9 text-white" />
          </div>
        </div>

        <div dir="rtl" className="pointer-events-auto absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4 sm:bottom-6 sm:left-6 sm:right-6">
          <div className="min-w-0 text-right">
            <h3 className="text-lg font-bold leading-7 sm:text-xl">{title}</h3>
            <p className="mt-1 max-w-[440px] text-xs leading-5 text-white/85 sm:text-sm">{description}</p>
          </div>
          <a
            href={href}
            className="flex h-10 shrink-0 items-center justify-center rounded-full bg-[#a65d69] px-4 text-xs text-white transition hover:bg-[#944b57] sm:px-5 sm:text-sm"
          >
            اكتشف الآن
          </a>
        </div>
      </div>
    </article>
  );
}

export default ServiceCard;
