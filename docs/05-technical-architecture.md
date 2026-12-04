# 05 — Technical Architecture

## 1. Recommended stack
- Next.js with App Router
- React and TypeScript
- Tailwind CSS
- Three.js
- React Three Fiber
- `@react-three/drei` for useful R3F helpers
- GSAP + ScrollTrigger + `@gsap/react`
- Lenis only if a smooth-scroll layer is genuinely needed
- Lucide React for interface icons

Do not add Framer Motion by default. GSAP covers the primary animation requirements; CSS handles basic UI transitions.

## 2. Rendering boundaries
- Keep the majority of the page as normal server-rendered or statically rendered React content.
- Isolate interactive 3D scenes and browser-dependent animation in client components.
- Dynamically load heavy 3D scenes when appropriate.
- Provide a poster/static image while the 3D scene loads.
- Avoid importing browser-only libraries from server components.
- Prevent hydration mismatches by keeping browser-specific calculations inside client effects or client-only components.

## 3. Suggested folder structure
```text
src/
  app/
    layout.tsx
    page.tsx
    globals.css
  components/
    layout/
      Navbar.tsx
      Footer.tsx
    sections/
      Hero.tsx
      Introduction.tsx
      Engineering.tsx
      SpatialAudio.tsx
      NoiseCancellation.tsx
      Performance.tsx
      Configurator.tsx
      FinalCTA.tsx
    three/
      SceneCanvas.tsx
      HeadphonesModel.tsx
      ExplodedView.tsx
      AudioWaves.tsx
      LightingRig.tsx
      CameraRig.tsx
    ui/
      Button.tsx
      SectionLabel.tsx
      FeatureCallout.tsx
      ProductFinishSelector.tsx
  hooks/
    useReducedMotion.ts
    useIsMobile.ts
  lib/
    animations/
      registerPlugins.ts
      heroTimeline.ts
      scrollSequences.ts
    constants.ts
    utils.ts
  types/
    product.ts
public/
  models/
  textures/
  images/
  fonts/
```

Adapt this structure to the repository if it already has an established convention. Do not reorganize unrelated code.

## 4. 3D asset requirements
Preferred format: GLB/GLTF.
The model should ideally contain named, separate meshes for:
- Headband
- Left and right ear cups
- Cushions
- Drivers / inner details
- Decorative or control elements

Before implementing the exploded view, inspect the actual model hierarchy and confirm that the required meshes exist. Do not write animation code against guessed mesh names.

Asset optimization:
- Use Draco or Meshopt geometry compression where suitable.
- Use KTX2/Basis textures where suitable.
- Resize textures to appropriate dimensions.
- Remove unused meshes, materials, and animations.
- Keep file size reasonable and test actual network transfer.
- Avoid huge uncompressed 4K textures without a clear visual need.
- Use a licensed asset or a model created for this project. Record its source and license in the project.

## 5. Suggested component responsibilities
- `Hero`: copy, CTAs, poster, and 3D scene composition.
- `SceneCanvas`: canvas setup, camera, renderer settings, and scene lifecycle.
- `HeadphonesModel`: model loading, materials, and model-specific refs.
- `Engineering`: narrative layout and scroll progress.
- `ExplodedView`: component transforms driven by a normalized progress value.
- `SpatialAudio`: abstract visual, independent from the headphone model.
- `NoiseCancellation`: accessible UI state controlling a visual metaphor.
- `Configurator`: selected finish state and model material/variant update.
- `useReducedMotion`: shared reduced-motion preference.
- `animations`: GSAP timelines and reusable animation setup.

## 6. State management
Local React state is sufficient for this landing page. Avoid adding Redux, Zustand, or a server state library unless a real requirement emerges.

Keep selected product finish and ANC visual state in the smallest component scope that needs them.

## 7. Performance engineering
- Use lazy loading and code splitting for heavy 3D scenes.
- Cap renderer pixel ratio (for example, `Math.min(devicePixelRatio, 1.5)`; profile before changing).
- Use `frameloop="demand"` for static scenes where practical.
- Avoid unnecessary React re-renders in animation loops; mutate Three.js objects through refs or frame callbacks.
- Pause or reduce animation when the scene is off-screen.
- Limit particle count and post-processing.
- Use efficient materials and instancing where useful.
- Avoid expensive dynamic shadows unless required.
- Provide WebGL fallback and a poster image.
- Test on mid-range mobile hardware, not only a development desktop.

## 8. Lenis and GSAP integration
If Lenis is used:
- Create one shared Lenis instance.
- Connect it to GSAP's ticker using the supported integration pattern.
- Ensure ScrollTrigger updates on Lenis scroll.
- Destroy the instance and remove ticker callbacks during cleanup.
- Do not combine with another smooth-scroll library or CSS scroll behavior that conflicts.

If native scrolling provides a better accessible/performance outcome, use native scrolling.

## 9. SEO and metadata
- Add meaningful page title and description.
- Use Open Graph metadata and a suitable social preview.
- Use semantic landmarks and heading order.
- Add descriptive alt text for meaningful imagery.
- Do not hide core product copy inside the 3D canvas.

## 10. Security and scope
This is a static marketing showcase. No backend, authentication, database, payment integration, or real checkout is required. Do not add these systems. Any enquiry CTA should be a clearly labelled demo interaction unless a real destination is provided.
