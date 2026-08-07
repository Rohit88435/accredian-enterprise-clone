type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: SectionHeadingProps) {
  const alignment = align === "center" ? "text-center items-center mx-auto" : "text-left items-start";

  return (
    <div className={`flex flex-col gap-4 max-w-2xl ${alignment}`}>
      <span className="eyebrow">{eyebrow}</span>
      <h2 className="font-display text-3xl md:text-4xl font-medium leading-tight text-ink">
        {title}
      </h2>
      {description && (
        <p className="text-ink-soft text-base md:text-lg leading-relaxed">{description}</p>
      )}
    </div>
  );
}
