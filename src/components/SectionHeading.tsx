interface SectionHeadingProps {
  label: string;
  title: string;
  description?: string;
  light?: boolean;
  align?: "left" | "center";
}

export function SectionHeading({
  label,
  title,
  description,
  light = false,
  align = "center",
}: SectionHeadingProps) {
  const alignClass = align === "center" ? "text-center mx-auto" : "text-left";

  return (
    <div className={`max-w-2xl ${alignClass}`}>
      <p
        className={`text-xs font-bold uppercase tracking-[0.2em] sm:text-sm ${
          light ? "text-gold" : "text-brand-red"
        }`}
      >
        {label}
      </p>
      <h2
        className={`mt-3 text-balance text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12] ${
          light ? "text-white" : "text-navy"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-5 text-base leading-relaxed sm:text-lg ${
            light ? "text-white/70" : "text-gray-600"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
