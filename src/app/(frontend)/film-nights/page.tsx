import { getPayload } from "payload";
import config from "@payload-config";
import Link from "next/link";
import "@/components/HomeBlocks/ContentCards.css";

export const dynamic = "force-dynamic";

export default async function FilmNightsPage() {
  const payload = await getPayload({ config });

  const filmNights = await payload.find({
    collection: "film-nights",
    sort: "eventDate",
  });

  return (
    <main className="film-nights-page">
      <h1>Upcoming Film Nights</h1>
      <p className="film-nights-description">
        Discover our upcoming movie screenings.
      </p>

      <div className="film-nights-grid">
        {filmNights.docs.map((filmNight) => (
          <article key={filmNight.id} className="content-card">
            {filmNight.image &&
              typeof filmNight.image !== "number" &&
              filmNight.image.url && (
                <img
                  src={filmNight.image.url}
                  alt={filmNight.image.alt || filmNight.title}
                />
              )}

            <div className="card-content">
              <h2>{filmNight.title}</h2>

              <p className="event-date">
                {new Date(filmNight.eventDate).toLocaleString("en-GB", {
                  timeZone: "Europe/Oslo",
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </p>

              <p>{filmNight.location}</p>

              <Link
                className="event-button"
                href={`/film-nights/${filmNight.id}`}
              >
                View Details
              </Link>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
