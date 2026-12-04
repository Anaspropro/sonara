# 04 — Motion and Interaction Specification

## 1. Motion principles
1. Motion must communicate product, hierarchy, or narrative.
2. Prefer a few high-quality sequences over many decorative effects.
3. Preserve readability and user control.
4. Avoid scroll hijacking and excessive pinning.
5. All major content must remain available without animation.
6. Respect `prefers-reduced-motion`.

## 2. Motion system
Use GSAP and ScrollTrigger for coordinated timelines and scroll-linked storytelling. Use React Three Fiber / Three.js for 3D scene animation. Use CSS transitions for simple hover, focus, and state changes. Avoid adding another animation library unless there is a clear need.

## 3. Motion inventory
| Element | Behavior | Trigger | Implementation |
|---|---|---|---|
| Hero product | Gentle float and slow rotation | Continuous, restrained | R3F / Three.js |
| Hero camera | Small pointer/touch-responsive parallax | Pointer movement, optional | R3F |
| Hero headline | Staggered reveal | Initial load | GSAP |
| Header | Surface/background transition | Scroll threshold | CSS / GSAP |
| Product intro | Camera or product angle transition | Scroll progress | GSAP + R3F |
| Exploded view | Components separate, hold, reassemble | Scroll progress | GSAP + R3F |
| Spatial visualization | Slow particle/ring movement | Section visibility | Three.js |
| ANC metaphor | Waves reduce/disappear | Accessible toggle | React state + Three.js |
| Battery figure | Count to 60 | Enters viewport | GSAP |
| Finish selector | Material/variant transition | User selection | React state + R3F |
| CTA | Subtle hover/press response | Pointer/keyboard | CSS |

## 4. Suggested timing
These are starting points, not rigid rules:
- UI hover/focus: 150–250 ms
- Text reveal: 500–800 ms
- Section reveal: 600–1000 ms
- Product float: slow, continuous, low amplitude
- Scroll-driven sequence: map directly to scroll progress; avoid arbitrary duration assumptions
- Scene transitions: use easing that feels deliberate, not springy or playful

## 5. Scroll behavior
- Integrate Lenis with GSAP ticker only if both are used.
- Avoid two independent smooth-scroll systems.
- Use ScrollTrigger `scrub` for product/camera sequences where useful.
- Pin only the engineering/exploded-view sequence if it materially improves the story.
- Ensure pinned sections do not become frustrating on short screens or mobile.
- Refresh ScrollTrigger after layout and asset changes.
- Clean up GSAP contexts and event listeners on component unmount.

## 6. 3D scene behavior
- Keep camera movement subtle and bounded.
- Avoid extreme pointer tracking that makes the product hard to inspect.
- Use stable lighting and exposure; preserve black material detail.
- Use a controlled environment/reflection setup where appropriate.
- Avoid expensive real-time shadows and post-processing unless profiling shows acceptable performance.

## 7. Reduced-motion mode
When `prefers-reduced-motion: reduce` is active:
- Disable continuous floating and pointer parallax.
- Replace scroll-scrubbed movement with static scene states or short opacity transitions.
- Do not pin sections.
- Disable count-up or show the final value immediately.
- Keep interactive controls functional.
- Prefer a static product image when WebGL is unavailable or unsuitable.

## 8. Interaction requirements
- All controls must have visible focus states.
- Color choices need text labels and `aria-pressed` or equivalent selected-state semantics.
- ANC toggle needs a clear accessible name and state.
- Hover must never be the only way to reveal essential information.
- Touch targets should be comfortably sized.
