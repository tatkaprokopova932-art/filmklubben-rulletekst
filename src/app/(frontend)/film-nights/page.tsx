import { getPayload } from "payload";
import config from "@payload-config";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function FilmNightsPage() {
  const payload = await getPayload({ config });

  const filmNights = await payload.find({
    collection: "film-nights",
    sort: "eventDate",
  });

  return (
    <main>
      <h1>Upcoming Film Nights</h1>
      <p>Discover our upcoming movie screenings.</p>

      {filmNights.docs.map((filmNight) => (
        <article key={filmNight.id}>
          {filmNight.image &&
            typeof filmNight.image !== "number" &&
            filmNight.image.url && (
              <img
                src={filmNight.image.url}
                alt={filmNight.image.alt || filmNight.title}
                width={300}
              />
            )}

          <h2>{filmNight.title}</h2>

          <p>
            {new Date(filmNight.eventDate).toLocaleTimeString("en-GB", {
              timeZone: "Europe/Oslo",
              hour: "2-digit",
              minute: "2-digit",
            })}
          </p>

          <p>{filmNight.location}</p>

          <Link href={`/film-nights/${filmNight.id}`}>View Details</Link>

          <p>
            {new Date(filmNight.eventDate).toLocaleDateString("en-GB", {
              timeZone: "Europe/Oslo",
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </p>
        </article>
      ))}
    </main>
  );
}
