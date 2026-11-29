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
          <h3>
            <Link href={`/reviews/${review.id}`}>{review.filmTitle}</Link>
          </h3>

          <DiceRating rating={review.rating} />
        </article>
      ))}
    </section>
  );
}
