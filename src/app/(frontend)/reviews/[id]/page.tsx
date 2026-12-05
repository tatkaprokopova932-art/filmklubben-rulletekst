import { getPayload } from "payload";
import config from "@payload-config";
import { RichText } from "@payloadcms/richtext-lexical/react";
import Link from "next/link";
import { notFound } from "next/navigation";
import FilmFactBox from "@/components/FilmFactBox/FilmFactBox";
import "../../ContentDetails.css";

type ReviewPageProps = {
  params: Promise<{ id: string }>;
};

export default async function ReviewPage({ params }: ReviewPageProps) {
  const { id } = await params;

  if (!/^\d+$/.test(id) || Number(id) < 1) {
    notFound();
  }

  const payload = await getPayload({ config });

  const review = await payload
    .findByID({
      collection: "reviews",
      id: Number(id),
    })
    .catch((error) => {
      if (error?.status === 404) {
        notFound();
      }
      throw error;
    });

  return (
    <main className="detail-page review-detail">
      <h1>{review.filmTitle}</h1>

      <div className="review-layout">
        {typeof review.image === "object" && review.image?.url && (
          <img
            className="review-poster"
            src={review.image.url}
            alt={review.image.alt}
          />
        )}

        <FilmFactBox review={review} />
      </div>

      <div className="detail-meta">
        {typeof review.author === "object" && review.author && (
          <p>Reviewed by: {review.author.name}</p>
        )}

        {review.publishedAt && (
          <p>
            Published:{" "}
            {new Date(review.publishedAt).toLocaleDateString("en-GB", {
              day: "numeric",
              month: "long",
              year: "numeric",
              timeZone: "UTC",
            })}
          </p>
        )}
      </div>

      <article className="detail-content">
        <h2>Film Review</h2>
        <RichText data={review.content} />
      </article>

      <Link className="back-link" href="/reviews">
        ← Back to all reviews
      </Link>
    </main>
  );
}
