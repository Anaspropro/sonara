interface FeatureCalloutProps {
  index?: string;
  title: string;
  description: string;
}

export function FeatureCallout({ index, title, description }: FeatureCalloutProps) {
  return (
    <div className="border-l border-border pl-5 transition-colors duration-200 hover:border-electric/60">
      {index && (
        <span className="mb-1 block font-mono text-xs tracking-[0.18em] text-electric">
          {index}
        </span>
      )}
      <h3 className="font-display text-lg font-medium tracking-tight text-text">
        {title}
      </h3>
      <p className="mt-1.5 text-sm leading-relaxed text-muted">{description}</p>
    </div>
  );
}
