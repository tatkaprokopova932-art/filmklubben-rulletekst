import { getPayload } from "payload";
import config from "@payload-config";
import ReviewsSection from "@/components/HomeBlocks/ReviewsSection";
import Pagination from "@/components/Pagination/Pagination";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

type ReviewsPageProps = {
  searchParams: Promise<{ page?: string | string[] }>;
};

export default async function ReviewsPage({ searchParams }: ReviewsPageProps) {
  const { page } = await searchParams;
  const currentPage = Number(page ?? "1");

  if (
    Array.isArray(page) ||
    !Number.isSafeInteger(currentPage) ||
    currentPage < 1
  ) {
    notFound();
  }

  const payload = await getPayload({ config });

  const reviews = await payload.find({
    collection: "reviews",
    sort: "-publishedAt",
    depth: 1,
    limit: 12,
    page: currentPage,
  });

  if (currentPage > 1 && currentPage > reviews.totalPages) {
    notFound();
  }

  return (
    <main>
      <ReviewsSection heading="Film Reviews" reviews={reviews.docs} />

      <Pagination
        currentPage={currentPage}
        totalPages={reviews.totalPages}
        basePath="/reviews"
      />
    </main>
  );
}
