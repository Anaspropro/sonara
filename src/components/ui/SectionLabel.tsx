interface SectionLabelProps {
  index: string;
  category: string;
}

export function SectionLabel({ index, category }: SectionLabelProps) {
  return (
    <p className="inline-flex items-center gap-3 text-xs font-medium uppercase tracking-[0.2em] text-muted">
      <span className="font-mono text-electric">{index}</span>
      <span aria-hidden="true" className="h-px w-6 bg-border" />
      <span>{category}</span>
    </p>
  );
}
