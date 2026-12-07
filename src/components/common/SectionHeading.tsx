interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  centered?: boolean;
  light?: boolean;
}

export function SectionHeading({ eyebrow, title, description, centered = false, light = false }: SectionHeadingProps) {
  return (
    <div className={`${centered ? 'mx-auto text-center' : ''} max-w-2xl`}>
      <p className={`mb-3 text-[10px] font-semibold uppercase tracking-[0.24em] ${light ? 'text-white/65' : 'text-bronze'}`}>{eyebrow}</p>
      <h2 className={`font-display text-4xl leading-[0.98] tracking-[-0.035em] sm:text-5xl ${light ? 'text-white' : 'text-ink'}`}>{title}</h2>
      {description && <p className={`mt-5 max-w-xl text-sm leading-7 ${centered ? 'mx-auto' : ''} ${light ? 'text-white/70' : 'text-muted'}`}>{description}</p>}
    </div>
  );
}
