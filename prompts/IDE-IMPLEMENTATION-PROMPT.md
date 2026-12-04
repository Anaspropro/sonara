# Master IDE Prompt — Build SONARA

You are a senior frontend engineer, creative developer, 3D web developer, and interaction designer. Implement the SONARA landing page in the current repository in accordance with the project documents.

## Read these documents first

Read all project documentation before implementation:

- `README.md`
- `docs/01-creative-brief.md`
- `docs/02-visual-design-system.md`
- `docs/03-page-architecture.md`
- `docs/04-motion-and-interaction-spec.md`
- `docs/05-technical-architecture.md`
- `docs/06-implementation-roadmap.md`
- `docs/07-acceptance-criteria.md`

Treat them as the product and engineering requirements. If a conflict exists, report it and ask before making a major product-direction change.

## Primary objective

Build a polished, premium, dark-futuristic, 3D-driven landing page for the fictional audio brand SONARA and its conceptual flagship headphones, SONARA ONE.

The result must be suitable for a client demonstration and developer portfolio. Prioritize coherent art direction, high-quality product presentation, responsive behavior, accessibility, maintainable code, and measured performance.

## Mandatory first step: inspect, do not blindly overwrite

Before editing:

1. Inspect the repository structure, framework version, package manager, existing dependencies, scripts, styling conventions, and current implementation.
2. Identify reusable code and existing assets.
3. Check whether the repository already contains a suitable headphone model and confirm its license/source.
4. Summarize the current state and propose a concise implementation plan.
5. Do not replace configuration files, rewrite the project, or install duplicate dependencies without a reason.

After the inspection and plan, proceed in small, testable phases. If the IDE environment allows autonomous implementation, continue through the phases and report completed work and blockers accurately.

## Technical requirements

- Use the existing framework if it is already Next.js/React; do not migrate without explicit justification.
- Use TypeScript where the project supports it.
- Use Tailwind CSS if already installed; preserve the repository's styling conventions.
- Use Three.js with React Three Fiber and Drei for the 3D experience.
- Use GSAP, ScrollTrigger, and `@gsap/react` for coordinated motion.
- Use Lenis only if smooth scrolling materially improves the experience. Integrate it correctly with GSAP and clean up resources.
- Do not add Framer Motion by default. Avoid redundant animation libraries.
- Keep interactive 3D scenes in client components. Keep ordinary page content lightweight and server-renderable where practical.
- Dynamically load heavy 3D components where appropriate.
- Use local React state for the few interactions; do not add global state management without a real need.

## Required page sections

Implement all sections in `docs/03-page-architecture.md`:

1. Navigation
2. Hero
3. Product introduction
4. Engineering / exploded view
5. Spatial audio visualization
6. Adaptive noise cancellation interaction
7. Battery and performance
8. Product finish configurator
9. Final CTA and footer

Use the exact brand direction and content principles in the documents. Ensure the page has a complete and convincing content hierarchy even before the 3D work is complete.

## Visual direction

- Main background: `#08090D`
- Secondary surface: `#11151D`
- Elevated surface: `#1A202B`
- Accent: `#477DFF`
- Primary text: `#F4F6FA`
- Muted text: `#929AA8`
- Borders: `#252B36`
- Display font: Space Grotesk or close equivalent
- Body font: Inter or close equivalent

Use restrained blue illumination, metallic product surfaces, strong typography, negative space, and cinematic contrast. Avoid generic template styling, excessive gradients, excessive glow, or random glassmorphism.

## 3D asset rules

1. Prefer a properly licensed GLB/GLTF headphone model with separate named meshes.
2. Do not invent or assume mesh names. Inspect the loaded model hierarchy and log/report the actual mesh names during development.
3. Do not implement an exploded view or material configurator until the asset supports the required parts/materials.
4. If no suitable model is present, do not silently use an unrelated model or claim that a placeholder is a finished product. Build a clear asset integration point and use a tasteful static poster or temporary placeholder that is clearly replaceable. Report what model is needed and its requirements.
5. Record the asset source and license.
6. Optimize geometry and textures where possible. Consider Draco/Meshopt and KTX2 only when supported by the build pipeline.
7. Ensure the product remains legible against the dark scene; preserve detail in black materials.

## Animation rules

- Motion must communicate a feature or support the narrative.
- Build the hero float/rotation and bounded camera response first.
- Use GSAP timelines with scoped contexts and proper cleanup.
- Use ScrollTrigger for a small number of meaningful scroll sequences.
- Avoid excessive pinned sections and scroll hijacking.
- Keep animation loops out of React state updates; use refs and Three.js object mutation where appropriate.
- Pause or reduce expensive scene activity when offscreen where practical.
- Implement reduced-motion behavior.
- Provide static fallbacks for WebGL failure and loading.
- Do not let animation delay or obscure the main content.

## Required interactions

- Navigation anchors work.
- Hero CTAs work.
- ANC toggle visibly changes the visualization and has an accessible name/state.
- Product finish selector changes the actual material or swaps to a real variant. If the model cannot support this, disclose the limitation and use a clearly labelled fallback rather than a fake control.
- Final CTA performs a real, clearly defined demo action, such as opening a concept enquiry modal or navigating to a supplied destination. Do not build a fake checkout or payment flow.
- Every control works by keyboard and touch as well as pointer.

## Performance and accessibility

- Respect `prefers-reduced-motion`.
- Provide a static product poster if WebGL is unsupported or disabled.
- Cap device pixel ratio and avoid unnecessary post-processing.
- Lazy-load below-the-fold 3D scenes.
- Avoid expensive real-time shadows unless justified.
- Use semantic HTML, correct heading order, accessible labels, visible focus, and adequate contrast.
- Do not make essential product content available only inside the canvas.
- Test responsive layouts and prevent horizontal overflow.

## Implementation sequence

Work in this order:

1. Repository inspection and implementation plan.
2. Design tokens, typography, navigation, footer, and responsive static sections.
3. 3D asset inspection/integration and hero scene.
4. Hero and section animation system.
5. Engineering exploded view.
6. Spatial audio visualization and ANC interaction.
7. Performance section and product configurator.
8. Responsive, accessibility, and reduced-motion pass.
9. Production build, performance checks, and final polish.

At the end of each phase:

- List files created/modified.
- Explain what is working.
- Run relevant lint/typecheck/build commands where available.
- Report errors honestly and fix them before moving on when practical.
- Identify any asset, license, or environment blocker.
- Do not claim a feature works unless it has been implemented and verified.

## Definition of done

Use every checklist in `docs/07-acceptance-criteria.md`. The production build must succeed. The page must be responsive and usable without WebGL or motion. All visible controls must perform their advertised action.

## Final response format

When implementation is complete, report:

1. Summary of the finished experience.
2. Key design and technical decisions.
3. Files created or modified.
4. Dependencies added and why.
5. 3D asset source and license status.
6. Features verified.
7. Build/lint/typecheck results.
8. Performance/accessibility results, including how they were measured.
9. Remaining limitations and recommended next steps.

Do not fabricate test results, performance scores, asset licenses, or completed features.
