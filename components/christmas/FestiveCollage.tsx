"use client";
import { useRef, useState } from "react";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { ArrowRight, Expand } from "lucide-react";
import { cn } from "@/libs/utils";
import { Lightbox } from "@/components/Lightbox";
import { galleryCaptions } from "@/libs/galleryCaptions";
import type { GalleryItem } from "@/libs/gallery";

// Photos from one of our Christmas parties (the same files as on /galerie).
import buffet from "@/public/images/galarie/00-weihnachtsfeier-1-buffet-lichter.jpg";
import room from "@/public/images/galarie/00-weihnachtsfeier-2-lichtervorhang.jpg";
import chili from "@/public/images/galarie/00-weihnachtsfeier-3-chili.jpg";
import chicken from "@/public/images/galarie/00-weihnachtsfeier-5-haehnchen-paprika.jpg";

const DIR = "/images/galarie/";
const FILES = [
  "00-weihnachtsfeier-1-buffet-lichter.jpg",
  "00-weihnachtsfeier-5-haehnchen-paprika.jpg",
  "00-weihnachtsfeier-3-chili.jpg",
  "00-weihnachtsfeier-2-lichtervorhang.jpg",
  "00-weihnachtsfeier-4-warmhaltebehaelter.jpg",
];
// All five party photos can be browsed in the lightbox.
const ITEMS: GalleryItem[] = FILES.map((f) => ({
  type: "image",
  src: DIR + f,
  alt: galleryCaptions[f] ?? "Weihnachtsfeier mit Lasies Catering",
}));

/**
 * One large photo and three small ones (a row below it on phones, a column
 * beside it from lg). Every tile opens the lightbox; the last one shows how
 * many more photos there are.
 */
export default function FestiveCollage() {
  const [open, setOpen] = useState(-1);
  const openerRef = useRef<HTMLButtonElement | null>(null);
  const more = ITEMS.length - 3;

  const tile = (
    index: number,
    src: StaticImageData,
    className: string,
    imgClass: string,
    sizes: string,
    overlay?: React.ReactNode
  ) => (
    <button
      type="button"
      onClick={(e) => {
        openerRef.current = e.currentTarget;
        setOpen(index);
      }}
      className={cn(
        "group relative overflow-hidden border border-gold/25 text-left",
        className
      )}
    >
      <Image
        src={src}
        alt={ITEMS[index].alt}
        fill
        sizes={sizes}
        placeholder="blur"
        className={cn(
          "object-cover transition duration-700 group-hover:scale-105",
          imgClass
        )}
      />
      <span className="sr-only"> – vergrößern</span>
      {overlay}
    </button>
  );

  return (
    <div className="mx-auto w-full max-w-lg lg:max-w-none">
      <div className="grid grid-cols-3 gap-3 sm:gap-4">
        {tile(
          0,
          buffet,
          "col-span-3 aspect-[4/3] rounded-[1.75rem] border-gold/30 shadow-2xl shadow-black/30 lg:col-span-2 lg:row-span-3 lg:aspect-auto",
          "object-[center_65%]",
          "(min-width: 1024px) 28vw, 90vw",
          <>
            <span
              aria-hidden
              className="absolute inset-0 bg-gradient-to-t from-olive-950/85 via-olive-950/10 to-transparent"
            />
            <span
              aria-hidden
              className="absolute inset-x-0 bottom-0 p-5 font-display text-lg italic text-cream sm:p-6 sm:text-xl"
            >
              Von einer unserer Weihnachtsfeiern
            </span>
            <span
              aria-hidden
              className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-olive-950/70 text-cream opacity-0 ring-1 ring-white/20 backdrop-blur-sm transition group-hover:opacity-100 group-focus-visible:opacity-100"
            >
              <Expand size={18} />
            </span>
          </>
        )}
        {tile(1, chicken, "aspect-square rounded-2xl", "object-center", "(min-width: 1024px) 14vw, 30vw")}
        {tile(2, chili, "aspect-square rounded-2xl", "object-[center_70%]", "(min-width: 1024px) 14vw, 30vw")}
        {tile(
          3,
          room,
          "aspect-square rounded-2xl",
          "object-top",
          "(min-width: 1024px) 14vw, 30vw",
          <span
            aria-hidden
            className="absolute inset-0 grid place-items-center bg-olive-950/60 font-display text-2xl text-cream transition group-hover:bg-olive-950/45"
          >
            +{more}
          </span>
        )}
      </div>
      <Link
        href="/galerie"
        className="mt-4 inline-flex items-center gap-1.5 py-1 text-sm font-semibold text-gold-light underline-offset-4 hover:underline lg:float-right"
      >
        Alle Fotos in der Galerie <ArrowRight size={14} aria-hidden />
      </Link>

      <Lightbox
        items={ITEMS}
        open={open}
        setOpen={setOpen}
        onClosed={() => openerRef.current?.focus()}
      />
    </div>
  );
}
