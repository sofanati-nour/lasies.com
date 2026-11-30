import Image, { StaticImageData } from "next/image";
import { FirSprig } from "@/components/christmas/Motifs";
import Snowfall from "@/components/christmas/Snowfall";
import { isChristmas } from "@/libs/season";

export default function PageHero({
  eyebrow,
  title,
  intro,
  image,
  imageAlt = "",
}: {
  eyebrow: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  image: StaticImageData;
  /** Describe the photo when it shows what the page is about. */
  imageAlt?: string;
}) {
  const xmas = isChristmas();
  return (
    <section className="relative isolate overflow-hidden bg-olive-950 pb-16 pt-36 text-cream sm:pb-20 sm:pt-44">
      <Image
        src={image}
        alt={imageAlt}
        fill
        preload
        loading="eager"
        sizes="100vw"
        placeholder="blur"
        className="-z-20 object-cover opacity-40"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-olive-950 via-olive-950/70 to-olive-950/30" />
      {xmas && <Snowfall />}
      <div className="container-x relative z-10">
        {xmas ? (
          <div className="flex items-center gap-3">
            <p className="eyebrow animate-fade-up !text-gold-light">{eyebrow}</p>
            <FirSprig size={64} className="animate-twinkle text-gold-light/70" />
          </div>
        ) : (
          <p className="eyebrow animate-fade-up !text-gold-light">{eyebrow}</p>
        )}
        <h1
          className="mt-4 max-w-3xl animate-fade-up hyphens-auto font-display text-[2rem] leading-[1.05] min-[400px]:text-4xl [overflow-wrap:anywhere] sm:text-6xl"
          style={{ animationDelay: "80ms" }}
        >
          {title}
        </h1>
        {intro && (
          <p
            className="mt-5 max-w-2xl animate-fade-up text-base leading-relaxed text-cream/80 sm:text-lg"
            style={{ animationDelay: "160ms" }}
          >
            {intro}
          </p>
        )}
      </div>
    </section>
  );
}
