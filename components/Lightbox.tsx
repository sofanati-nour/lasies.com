"use client";
import { useCallback, useEffect, useRef } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { cn } from "@/libs/utils";
import type { GalleryItem } from "@/libs/gallery";

/**
 * Full-screen photo/video viewer used by /galerie and the festive section
 * on the homepage. `open` is the index of the item shown, -1 when closed.
 */
export function Lightbox({
  items,
  open,
  setOpen,
  onClosed,
}: {
  items: GalleryItem[];
  open: number;
  setOpen: React.Dispatch<React.SetStateAction<number>>;
  /** Called after closing, e.g. to return focus to the thumbnail. */
  onClosed?: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const count = items.length;

  const prev = useCallback(
    () => setOpen((i) => (i - 1 + count) % count),
    [count, setOpen]
  );
  const next = useCallback(
    () => setOpen((i) => (i + 1) % count),
    [count, setOpen]
  );

  // Native modal dialog: focus stays inside, the page behind is inert and
  // Escape closes it.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open >= 0 && !dialog.open) {
      dialog.showModal();
      document.body.style.overflow = "hidden";
    } else if (open < 0 && dialog.open) {
      dialog.close();
    }
  }, [open]);

  const onClose = () => {
    document.body.style.overflow = "";
    setOpen(-1);
    onClosed?.();
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLDialogElement>) => {
    // Leave arrow keys to the video player when it has focus.
    if ((e.target as HTMLElement).tagName === "VIDEO") return;
    if (e.key === "ArrowRight") {
      e.preventDefault();
      next();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      prev();
    }
  };

  const current = open >= 0 ? items[open] : null;

  return (
    <dialog
      ref={dialogRef}
      aria-label={current?.type === "video" ? "Videoansicht" : "Bildansicht"}
      onClose={onClose}
      onKeyDown={onKeyDown}
      onClick={(e) => {
        // Click on the dark backdrop area closes the lightbox.
        if (e.target === e.currentTarget) setOpen(-1);
      }}
      className="dialog-screen bg-olive-950/95 backdrop-blur-sm open:flex open:items-center open:justify-center"
    >
      {current && (
        <>
          <figure className="relative h-[80svh] w-[92vw] max-w-5xl">
            {current.type === "video" ? (
              <video
                key={current.src}
                src={current.src}
                poster={current.poster}
                controls
                playsInline
                aria-label={current.alt}
                className="h-full w-full object-contain"
              />
            ) : (
              <Image
                src={current.src}
                alt={current.alt}
                fill
                sizes="92vw"
                className="object-contain"
                loading="eager"
              />
            )}
            {/* Visual caption; screen readers already get the alt text. */}
            <figcaption
              aria-hidden
              className="absolute inset-x-0 -bottom-9 text-center text-sm text-cream/80"
            >
              {current.alt}
            </figcaption>
          </figure>

          <p
            className="absolute left-1/2 top-5 -translate-x-1/2 text-sm tabular-nums text-cream/75"
            aria-live="polite"
          >
            {open + 1} / {count}
            <span className="sr-only">: {current.alt}</span>
          </p>
          <LightboxButton
            label="Schließen"
            className="right-4 top-4"
            onClick={() => setOpen(-1)}
            autoFocus
          >
            <X size={24} aria-hidden />
          </LightboxButton>
          {count > 1 && (
            <>
              <LightboxButton
                label="Vorheriges Bild oder Video"
                className="left-2 top-1/2 -translate-y-1/2 sm:left-6"
                onClick={prev}
              >
                <ChevronLeft size={28} aria-hidden />
              </LightboxButton>
              <LightboxButton
                label="Nächstes Bild oder Video"
                className="right-2 top-1/2 -translate-y-1/2 sm:right-6"
                onClick={next}
              >
                <ChevronRight size={28} aria-hidden />
              </LightboxButton>
            </>
          )}
        </>
      )}
    </dialog>
  );
}

function LightboxButton({
  label,
  className,
  onClick,
  autoFocus,
  children,
}: {
  label: string;
  className: string;
  onClick: () => void;
  autoFocus?: boolean;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      autoFocus={autoFocus}
      onClick={onClick}
      className={cn(
        // Opaque dark disc so the controls stay visible on any photo.
        "absolute grid h-12 w-12 place-items-center rounded-full bg-olive-950/85 text-cream shadow-lg ring-1 ring-white/25 transition hover:bg-gold hover:text-olive-950",
        className
      )}
    >
      {children}
    </button>
  );
}
