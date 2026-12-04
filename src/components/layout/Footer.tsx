import { BRAND, NAV_LINKS } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="border-t border-border bg-void py-14 text-muted">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-start">
          <div className="max-w-md">
            <p className="font-display text-base font-semibold tracking-[0.22em] text-text">
              {BRAND.name}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Precision-engineered sound. Immersive by nature. A spatial-audio
              hardware concept showcase.
            </p>
          </div>

          <nav aria-label="Footer" className="flex flex-wrap gap-x-8 gap-y-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-muted transition-colors hover:text-text"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#configurator"
              className="text-sm text-muted transition-colors hover:text-text"
            >
              Finishes
            </a>
          </nav>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-border pt-8 text-xs leading-relaxed text-muted/85 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-2xl">{BRAND.disclaimer}</p>
          <p className="shrink-0 font-mono uppercase tracking-[0.14em] text-muted/70">
            Concept Showcase &middot; {BRAND.product}
          </p>
        </div>
      </div>
    </footer>
  );
}
