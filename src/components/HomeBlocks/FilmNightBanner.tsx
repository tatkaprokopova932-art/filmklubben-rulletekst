import type { FilmNight } from "@/payload-types";
import Link from "next/link";
import { RichText } from "@payloadcms/richtext-lexical/react";

type FilmNightBannerProps = {
  filmNight: FilmNight;
};

export default function FilmNightBanner({ filmNight }: FilmNightBannerProps) {
  return (
    <section>
      <h2>{filmNight.title}</h2>

      {typeof filmNight.image === "object" && filmNight.image?.url && (
        <img src={filmNight.image.url} alt={filmNight.image.alt} />
      )}

      {filmNight.description && <RichText data={filmNight.description} />}

      <Link href={`/film-nights/${filmNight.id}`}>Register now</Link>
    </section>
  );
}
