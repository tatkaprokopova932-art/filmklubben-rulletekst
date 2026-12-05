import type { FilmNight } from "@/payload-types";
import Link from "next/link";
import { RichText } from "@payloadcms/richtext-lexical/react";
import "./FilmNightBanner.css";

type FilmNightBannerProps = {
  filmNight: FilmNight;
};

export default function FilmNightBanner({ filmNight }: FilmNightBannerProps) {
  return (
    <section className="film-night-banner">
      {typeof filmNight.image === "object" && filmNight.image?.url && (
        <img
          className="banner-image"
          src={filmNight.image.url}
          alt={filmNight.image.alt}
        />
      )}

      <div className="banner-content">
        <p className="banner-label">Upcoming Film Night</p>

        <h2>{filmNight.title}</h2>

        <div className="banner-details">
          <p>
            {new Date(filmNight.eventDate).toLocaleString("en-GB", {
              day: "numeric",
              month: "long",
              year: "numeric",
              hour: "2-digit",
              minute: "2-digit",
              timeZone: "Europe/Oslo",
            })}
          </p>

          {filmNight.location && <p>{filmNight.location}</p>}
        </div>

        {filmNight.description && (
          <div className="banner-description">
            <RichText data={filmNight.description} />
          </div>
        )}

        <Link className="banner-button" href={`/film-nights/${filmNight.id}`}>
          Register now
        </Link>
      </div>
    </section>
  );
}
