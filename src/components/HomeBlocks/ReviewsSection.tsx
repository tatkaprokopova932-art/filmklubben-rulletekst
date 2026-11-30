import type { Review } from "@/payload-types";
import Link from "next/link";
import DiceRating from "@/components/DiceRating/DiceRating";

type ReviewsSectionProps = {
  heading: string;
  reviews: Review[];
};

export default function ReviewsSection({
  heading,
  reviews,
}: ReviewsSectionProps) {
  return (
    <section>
      <h2>{heading}</h2>

      {reviews.map((review) => (
        <article key={review.id}>
          {typeof review.image === "object" && review.image?.url && (
            <img src={review.image.url} alt={review.image.alt} />
          )}
          <h3>
            <Link href={`/reviews/${review.id}`}>{review.filmTitle}</Link>
          </h3>

          <p>
    Rating: <DiceRating rating={review.rating} /> {review.rating}/6
</p>

{review.publishedAt && (
    <p>
        Published: {new Date(review.publishedAt).toLocaleDateString('en-GB', {
            day: 'numeric',
            month: 'long',
            year: 'numeric',
            timeZone: 'UTC',
        })}
    </p>
)}
        </article>
      ))}
    </section>
  );
}
