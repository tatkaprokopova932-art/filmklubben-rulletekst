import { getPayload } from "payload";
import config from "@payload-config";
import { RichText } from "@payloadcms/richtext-lexical/react";
import RegistrationForm from "@/components/RegistrationForm";
import Link from "next/link";
import "../../ContentDetails.css";

type Props = {
  params: Promise<{ id: string }>;
};

export default async function FilmNightDetailsPage({ params }: Props) {
  const { id } = await params;

  const payload = await getPayload({ config });

  const filmNight = await payload.findByID({
    collection: "film-nights",
    id: Number(id),
  });

  return (
    <main className="detail-page">
      <div className="film-night-detail">
        <h1>{filmNight.title}</h1>

        {filmNight.image &&
          typeof filmNight.image !== "number" &&
          filmNight.image.url && (
            <img
              className="article-cover"
              src={filmNight.image.url}
              alt={filmNight.image.alt || filmNight.title}
            />
          )}

        <div className="event-info">
          <p>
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
        </div>

        <div className="detail-content">
          {filmNight.description && <RichText data={filmNight.description} />}
        </div>

        <RegistrationForm filmNightId={filmNight.id} />

        <Link className="back-link" href="/film-nights">
          ← Back to film nights
        </Link>
      </div>
    </main>
  );
}
