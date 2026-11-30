"use client";
import { useRef, useState } from "react";
import Image from "next/image";
import { Play } from "lucide-react";
import { cn } from "@/libs/utils";
import type { GalleryItem } from "@/libs/gallery";
import { galleryTileClasses } from "@/libs/galleryLayout";
import { Lightbox } from "@/components/Lightbox";

export function Galarie({ items }: { items: GalleryItem[] }) {
  const [open, setOpen] = useState(-1);
  // Focus goes back to the thumbnail that opened the lightbox.
  const openerRef = useRef<HTMLButtonElement | null>(null);
  const tileClasses = galleryTileClasses(items.map((i) => i.type === "video"));

  return (
    <>
      <ul className="grid grid-flow-dense auto-rows-[150px] grid-cols-2 gap-3 sm:auto-rows-[200px] md:grid-cols-4 md:gap-4">
        {items.map((item, index) => (
          <li
            key={item.src}
            className={cn("relative", tileClasses[index])}
          >
            <button
              type="button"
              onClick={(e) => {
                openerRef.current = e.currentTarget;
                setOpen(index);
              }}
              className="group absolute inset-0 overflow-hidden rounded-2xl bg-cream-dark"
              {...(item.type === "video"
                ? { "aria-label": `${item.alt} – abspielen` }
                : {})}
            >
              {item.type === "video" ? (
                <VideoTile src={item.src} poster={item.poster} />
              ) : (
                <>
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes={
                      tileClasses[index].includes("col-span-2")
                        ? "(min-width: 768px) 50vw, 50vw"
                        : "(min-width: 768px) 25vw, 50vw"
                    }
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />
                  <span className="sr-only"> – vergrößern</span>
                </>
              )}
              <span className="absolute inset-0 bg-olive-950/0 transition group-hover:bg-olive-950/20" />
            </button>
          </li>
        ))}
      </ul>

      <Lightbox
        items={items}
        open={open}
        setOpen={setOpen}
        onClosed={() => openerRef.current?.focus()}
      />
    </>
  );
}

/** Still preview (first frame or cover image); plays only in the lightbox. */
function VideoTile({ src, poster }: { src: string; poster?: string }) {
  return (
    <span className="absolute inset-0">
      <video
        src={`${src}#t=0.1`}
        poster={poster}
        muted
        playsInline
        preload="metadata"
        aria-hidden
        tabIndex={-1}
        className="pointer-events-none h-full w-full object-cover transition duration-700 group-hover:scale-105"
      />
      <span className="absolute bottom-3 left-3 flex items-center gap-1.5 rounded-full bg-olive-950/75 px-3 py-1.5 text-xs font-semibold text-cream backdrop-blur-sm">
        <Play size={12} fill="currentColor" aria-hidden /> Video
      </span>
    </span>
  );
}
