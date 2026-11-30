import type { Article } from "@/payload-types";
import Link from "next/link";

type ArticlesSectionProps = {
  heading: string;
  articles: Article[];
};

export default function ArticlesSection({
  heading,
  articles,
}: ArticlesSectionProps) {
  return (
    <section>
      <h2>{heading}</h2>

      {articles.map((article) => (
        <article key={article.id}>
          {typeof article.image === 'object' &&
    article.image?.url && (
        <img
            src={article.image.url}
            alt={article.image.alt}
        />
    )}
          <h3>
            <Link href={`/articles/${article.id}`}>{article.title}</Link>
          </h3>

          <p>{article.subtitle}</p>
        </article>
      ))}
    </section>
  );
}
