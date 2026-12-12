function SectionFrame({
  id,
  title,
  children,
  className = "",
  containerClassName = "",
  paddingClassName = "px-5 py-16 md:px-10 lg:px-16",
}) {
  return (
    <section
      id={id}
      className={`${paddingClassName} ${className}`}
      aria-labelledby={title ? `${id}-title` : undefined}
      aria-label={title ? undefined : id}
    >
      <div className={`mx-auto w-full ${containerClassName || "max-w-[1368px]"}`}>
        {title && <h2 id={`${id}-title`} className="m-0 text-xl font-bold md:text-2xl">{title}</h2>}
        {children}
      </div>
    </section>
  );
}

export default SectionFrame;
