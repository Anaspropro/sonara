"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, Pause, Volume2, X } from "lucide-react";
import { BRAND, NAV_LINKS } from "@/lib/constants";
import { soundEngine } from "@/lib/audio/soundEngine";

interface NavbarProps {
  onOpenEnquiry: () => void;
}

export function Navbar({ onOpenEnquiry }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const drawerRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    setMusicPlaying(soundEngine.isMusicPlaying());
    return soundEngine.subscribeMusic(setMusicPlaying);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const dialog = drawerRef.current;
    if (!dialog) return;

    const onClose = () => setMobileOpen(false);
    dialog.addEventListener("close", onClose);

    // Fallback light-dismiss for browsers without closedby="any" (e.g. Safari)
    if (!("closedBy" in HTMLDialogElement.prototype)) {
      let pressedOutside = false;
      const outside = (e: PointerEvent) => {
        const r = dialog.getBoundingClientRect();
        return (
          e.clientX < r.left ||
          e.clientX > r.right ||
          e.clientY < r.top ||
          e.clientY > r.bottom
        );
      };
      const onDown = (e: PointerEvent) => {
        pressedOutside = outside(e);
      };
      const onUp = (e: PointerEvent) => {
        if (pressedOutside && outside(e)) {
          dialog.close();
        }
      };
      dialog.addEventListener("pointerdown", onDown);
      dialog.addEventListener("pointerup", onUp);
      return () => {
        dialog.removeEventListener("close", onClose);
        dialog.removeEventListener("pointerdown", onDown);
        dialog.removeEventListener("pointerup", onUp);
      };
    }

    return () => {
      dialog.removeEventListener("close", onClose);
    };
  }, []);

  const openMobileMenu = () => {
    const dialog = drawerRef.current;
    if (!dialog) return;
    setMobileOpen(true);
    dialog.showModal();
  };

  const closeMobileMenu = () => {
    const dialog = drawerRef.current;
    if (!dialog) return;
    dialog.close();
  };

  const handleMobileNavClick = () => {
    closeMobileMenu();
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        scrolled
          ? "border-b border-border/80 bg-void/90 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
        <a
          href="#top"
          className="font-display text-lg font-semibold tracking-[0.22em] text-text transition-colors hover:text-electric"
        >
          {BRAND.name}
        </a>

        {/* Single semantic navigation landmark */}
        <nav aria-label="Primary" className="flex items-center gap-6">
          <ul className="hidden items-center gap-8 md:flex">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm font-medium text-muted transition-colors duration-200 hover:text-text"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <button
            type="button"
            onClick={() => soundEngine.toggleMusic()}
            aria-pressed={musicPlaying}
            aria-label={musicPlaying ? "Pause music" : "Play music"}
            className={`inline-flex min-h-10 min-w-10 items-center justify-center rounded-full border px-3 text-xs font-mono uppercase tracking-[0.12em] transition-colors ${
              musicPlaying
                ? "border-electric bg-electric/15 text-text"
                : "border-border bg-surface/70 text-muted hover:border-electric/60 hover:text-text"
            }`}
          >
            {musicPlaying ? (
              <Pause className="h-4 w-4 text-electric" aria-hidden="true" />
            ) : (
              <Volume2 className="h-4 w-4 text-electric" aria-hidden="true" />
            )}
            <span className="ml-1.5 hidden sm:inline">
              {musicPlaying ? "Pause" : "Sound"}
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenEnquiry}
            className="hidden min-h-10 items-center justify-center rounded-full bg-electric px-5 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-white transition-colors duration-200 hover:bg-electric-hover active:scale-[0.98] sm:inline-flex"
          >
            Discover SONARA ONE
          </button>

          <button
            type="button"
            onClick={openMobileMenu}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label="Open navigation menu"
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg border border-border bg-surface/80 text-text transition-colors hover:border-electric/60 md:hidden"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
        </nav>
      </div>

      {/* Native top-layer modal dialog for mobile navigation */}
      <dialog
        ref={drawerRef}
        id="mobile-nav-drawer"
        aria-labelledby="mobile-nav-title"
        closedby="any"
        className="m-0 ml-auto h-dvh max-h-none w-[min(22rem,86dvw)] max-w-none border-l border-border bg-surface p-6 text-text shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-border pb-4">
          <h1
            id="mobile-nav-title"
            className="font-display text-base font-semibold tracking-[0.2em] text-text"
          >
            {BRAND.name}
          </h1>
          <button
            type="button"
            onClick={closeMobileMenu}
            autoFocus
            aria-label="Close navigation menu"
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg border border-border bg-elevated text-text transition-colors hover:border-electric"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <ul className="mt-6 flex flex-col gap-2">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={handleMobileNavClick}
                className="flex min-h-12 items-center rounded-lg px-3 font-display text-lg font-medium text-text transition-colors hover:bg-elevated hover:text-electric"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-8 border-t border-border pt-6">
          <button
            type="button"
            onClick={() => {
              closeMobileMenu();
              onOpenEnquiry();
            }}
            className="flex min-h-12 w-full items-center justify-center rounded-full bg-electric px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-electric-hover"
          >
            Discover SONARA ONE
          </button>
        </div>
      </dialog>
    </header>
  );
}
