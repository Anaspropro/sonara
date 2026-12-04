"use client";

import { useEffect, useRef, useState } from "react";
import { CheckCircle2, X } from "lucide-react";
import { BRAND, PRODUCT_FINISHES } from "@/lib/constants";
import type { FinishId } from "@/types/product";

interface ConceptEnquiryDialogProps {
  open: boolean;
  selectedFinishId: FinishId;
  onClose: () => void;
}

export function ConceptEnquiryDialog({
  open,
  selectedFinishId,
  onClose,
}: ConceptEnquiryDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [finishId, setFinishId] = useState<FinishId>(selectedFinishId);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setFinishId(selectedFinishId);
  }, [selectedFinishId]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      setSubmitted(false);
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = "";
      onClose();
    };
    dialog.addEventListener("close", handleClose);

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
        dialog.removeEventListener("close", handleClose);
        dialog.removeEventListener("pointerdown", onDown);
        dialog.removeEventListener("pointerup", onUp);
      };
    }

    return () => {
      dialog.removeEventListener("close", handleClose);
    };
  }, [onClose]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const activeFinish =
    PRODUCT_FINISHES.find((f) => f.id === finishId) ?? PRODUCT_FINISHES[0];

  return (
    <dialog
      ref={dialogRef}
      id="concept-enquiry-dialog"
      aria-labelledby="enquiry-dialog-title"
      closedby="any"
      className="m-auto w-[min(32rem,calc(100dvw-2rem))] rounded-2xl border border-border bg-surface p-6 text-text shadow-2xl sm:p-8"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-electric">
            Concept Showcase Demo
          </p>
          <h1
            id="enquiry-dialog-title"
            className="mt-1 font-display text-2xl font-semibold tracking-tight text-text"
          >
            Experience {BRAND.product}
          </h1>
        </div>

        <button
          type="button"
          onClick={() => dialogRef.current?.close()}
          aria-label="Close concept enquiry dialog"
          className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-lg border border-border bg-elevated text-muted transition-colors hover:border-electric hover:text-text"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      {submitted ? (
        <div className="mt-6 rounded-xl border border-border bg-elevated p-6 text-center">
          <CheckCircle2
            className="mx-auto h-10 w-10 text-electric"
            aria-hidden="true"
          />
          <h2 className="mt-4 font-display text-lg font-medium text-text">
            Concept Interest Recorded (Demo)
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            Thank you{name ? `, ${name}` : ""}. Your preference for{" "}
            <span className="font-medium text-text">
              {BRAND.product} &mdash; {activeFinish.name}
            </span>{" "}
            was captured in this interactive demonstration. No data was
            transmitted and no payment was processed.
          </p>
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            className="mt-6 inline-flex min-h-11 items-center justify-center rounded-full bg-electric px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-electric-hover"
          >
            Return to Showcase
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-6 space-y-5">
          <p className="text-sm leading-relaxed text-muted">
            Reserve a simulated concept preview for {BRAND.product} ({BRAND.conceptPrice}{" "}
            concept MSRP). This form is a static portfolio demonstration.
          </p>

          <div>
            <label
              htmlFor="enquiry-name"
              className="block text-xs font-medium uppercase tracking-[0.14em] text-muted"
            >
              Name
            </label>
            <input
              id="enquiry-name"
              name="name"
              type="text"
              autoComplete="name"
              required
              autoFocus
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Alex Rivera"
              className="mt-2 block w-full rounded-lg border border-border bg-void px-3.5 py-2.5 text-sm text-text placeholder:text-muted/50 focus:border-electric focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="enquiry-email"
              className="block text-xs font-medium uppercase tracking-[0.14em] text-muted"
            >
              Email
            </label>
            <input
              id="enquiry-email"
              name="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="alex@example.com"
              className="mt-2 block w-full rounded-lg border border-border bg-void px-3.5 py-2.5 text-sm text-text placeholder:text-muted/50 focus:border-electric focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="enquiry-finish"
              className="block text-xs font-medium uppercase tracking-[0.14em] text-muted"
            >
              Preferred Finish
            </label>
            <select
              id="enquiry-finish"
              name="finish"
              value={finishId}
              onChange={(e) => setFinishId(e.target.value as FinishId)}
              className="mt-2 block w-full rounded-lg border border-border bg-void px-3.5 py-2.5 text-sm text-text focus:border-electric focus:outline-none"
            >
              {PRODUCT_FINISHES.map((finish) => (
                <option key={finish.id} value={finish.id}>
                  {finish.name} &mdash; {finish.tagline}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-wrap items-center justify-end gap-3 border-t border-border pt-5">
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              className="inline-flex min-h-11 items-center justify-center rounded-full border border-border px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-muted transition-colors hover:border-text/40 hover:text-text"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="inline-flex min-h-11 items-center justify-center rounded-full bg-electric px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-electric-hover"
            >
              Submit Demo Request
            </button>
          </div>
        </form>
      )}
    </dialog>
  );
}
