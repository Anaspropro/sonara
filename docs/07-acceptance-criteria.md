# 07 — Acceptance Criteria and Definition of Done

## Brand and content
- [ ] SONARA identity and SONARA ONE product are consistently named.
- [ ] The first screen clearly communicates the product and value proposition.
- [ ] Copy is concise, coherent, and proofread.
- [ ] Fictional product claims are treated as concept content, not verified facts.
- [ ] The page has a clear primary CTA and sensible navigation.

## Visual design
- [ ] Dark futuristic art direction is consistent.
- [ ] Typography, colors, spacing, buttons, and borders form a coherent system.
- [ ] The product remains the main visual focus.
- [ ] No section feels like an unrelated template.
- [ ] No unnecessary gradients, clutter, or decorative effects.

## 3D
- [ ] Hero model loads reliably.
- [ ] Camera and lighting reveal the product clearly.
- [ ] Model movement is subtle and controllable.
- [ ] Loading state and static fallback are present.
- [ ] Exploded view uses verified model meshes, not guessed names.
- [ ] Finish selector changes the actual model appearance or a real model variant.
- [ ] 3D scenes do not block access to essential content.

## Animation and interaction
- [ ] Motion supports the story and does not overwhelm content.
- [ ] Scroll animations work on supported browsers.
- [ ] No scroll hijacking or unnecessary pinning.
- [ ] ANC control changes the visual state and exposes its state accessibly.
- [ ] Product selector works by pointer, touch, and keyboard.
- [ ] CTAs navigate or perform a clearly described action.
- [ ] Event listeners, animation contexts, and render loops are cleaned up correctly.

## Responsive behavior
- [ ] No horizontal overflow at common viewport widths.
- [ ] Navigation works on mobile.
- [ ] Touch targets are usable.
- [ ] Mobile animation complexity is controlled.
- [ ] Text and product visuals retain clear hierarchy.

## Accessibility
- [ ] Semantic landmarks and heading order are used.
- [ ] All interactive controls are keyboard accessible.
- [ ] Focus states are visible.
- [ ] Color is not the only way to identify selected finishes.
- [ ] Reduced-motion preference is respected.
- [ ] Meaningful images have appropriate alt text.
- [ ] WebGL failure does not hide the product or essential copy.

## Performance and quality
- [ ] Heavy scenes are lazy-loaded where appropriate.
- [ ] Model and texture assets are optimized.
- [ ] Renderer pixel ratio and scene complexity are bounded.
- [ ] No avoidable layout shifts.
- [ ] No uncaught console errors or broken network requests.
- [ ] Lighthouse targets are measured on a production build: Performance 85+, Accessibility 95+, Best Practices 95+, SEO 95+ as aspirational targets.
- [ ] Tested on at least one mobile device or realistic mobile emulation and more than one browser.

## Release
- [ ] Production build succeeds.
- [ ] Deployment URL works over HTTPS.
- [ ] Metadata and social preview are configured.
- [ ] Asset sources and licenses are recorded.
- [ ] Known limitations are documented.
