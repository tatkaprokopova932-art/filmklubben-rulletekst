import type { Review } from "@/payload-types";
import Link from "next/link";
import DiceRating from "@/components/DiceRating/DiceRating";
import "./ContentCards.css";

type ReviewsSectionProps = {
  heading: string;
  reviews: Review[];
};

export default function ReviewsSection({
  heading,
  reviews,
}: ReviewsSectionProps) {
  return (
    <section className="content-section">
      <h2>{heading}</h2>

      <div className="reviews-grid">
        {reviews.map((review) => (
          <article key={review.id} className="content-card">
            {typeof review.image === "object" && review.image?.url && (
              <img src={review.image.url} alt={review.image.alt} />
            )}

            <div className="card-content">
              <h3>
                <Link href={`/reviews/${review.id}`}>{review.filmTitle}</Link>
              </h3>

              <p className="card-rating">
                <DiceRating rating={review.rating} /> {review.rating}/6
              </p>

              {review.publishedAt && (
                <p>
                  {new Date(review.publishedAt).toLocaleDateString("en-GB", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                    timeZone: "UTC",
                  })}
                </p>
              )}

              <Link className="card-link" href={`/reviews/${review.id}`}>
                Read review →
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
