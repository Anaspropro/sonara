# 02 — Visual Design System

## 1. Art direction
Dark futuristic with cinematic restraint. Use deep charcoal surfaces, metallic product materials, controlled electric-blue light, and generous negative space.

Avoid:
- Neon on every element
- Excessive glassmorphism
- Unnecessary gradients
- Generic dashboard/card layouts
- Constant motion with no narrative purpose
- Overcrowded text or feature lists

The product should remain the visual hero.

## 2. Color tokens
| Token | Hex | Intended use |
|---|---|---|
| `--color-void` | `#08090D` | Main page background |
| `--color-surface` | `#11151D` | Alternate section background |
| `--color-elevated` | `#1A202B` | Cards and elevated surfaces |
| `--color-steel` | `#222B38` | Dividers and secondary surfaces |
| `--color-electric` | `#477DFF` | Primary accent and active states |
| `--color-text` | `#F4F6FA` | Primary text |
| `--color-muted` | `#929AA8` | Secondary text |
| `--color-border` | `#252B36` | Subtle borders |

Use blue sparingly for hierarchy, interaction, and light accents. Do not make every section blue.

## 3. Typography
- Display: Space Grotesk (or a visually similar geometric sans-serif)
- Body: Inter (or a highly legible neutral sans-serif)
- Headlines: large, bold, tight tracking, controlled line lengths
- Body: comfortable line height and restrained width
- Labels: small uppercase text with increased letter spacing

Use local or optimized font loading where practical. Avoid layout shifts caused by late font loading.

## 4. Layout
- Desktop-first composition, but mobile must be intentionally designed.
- Use a consistent max-width container and responsive spacing scale.
- Use full-bleed visual sections selectively.
- Preserve generous negative space around the product.
- Alternate immersive full-screen moments with readable editorial layouts.
- Ensure text remains readable over imagery; use overlays only when needed.

## 5. Components
- Header/navigation: minimal, transparent over hero, solid or blurred surface after scrolling if appropriate.
- Primary CTA: electric-blue fill, high contrast, clear hover/focus/pressed states.
- Secondary CTA: text or subtle outlined treatment.
- Section label: small uppercase index and category.
- Feature callout: concise heading and one short explanatory sentence.
- Product selector: accessible buttons with selected state and text labels, not color alone.
- Footer: minimal navigation, brand statement, fictional social links only if clearly presented as placeholders.

## 6. Responsive behavior
- Desktop: full 3D hero, richer camera movement, pinned scroll sequences only where they add value.
- Tablet: reduce scene complexity and animation distance; preserve clear composition.
- Mobile: use touch-friendly controls, simpler or shorter animations, static image fallback when appropriate, and avoid long pinned sequences.
- Navigation must work without hover.
- No horizontal overflow at common viewport sizes.

## 7. Visual consistency
All sections must share the same design language. Do not let each section look like a separate template. Keep radius, border, typography, spacing, button behavior, and motion vocabulary consistent.
