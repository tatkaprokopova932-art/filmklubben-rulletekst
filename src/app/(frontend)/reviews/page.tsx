import { getPayload } from "payload";
import config from "@payload-config";
import ReviewsSection from "@/components/HomeBlocks/ReviewsSection";

export const dynamic = 'force-dynamic'

export default async function ReviewsPage() {
  const payload = await getPayload({ config });

  const reviews = await payload.find({
    collection: "reviews",
    sort: "-publishedAt",
    depth: 1,
    limit: 12,
  });

  return (
    <main>
      <ReviewsSection heading="Film Reviews" reviews={reviews.docs} />
    </main>
  );
}