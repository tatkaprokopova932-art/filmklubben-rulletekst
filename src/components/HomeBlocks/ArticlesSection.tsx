import type { Article } from "@/payload-types";
import Link from "next/link";
import "./ContentCards.css";

type ArticlesSectionProps = {
  heading: string;
  articles: Article[];
};

export default function ArticlesSection({
  heading,
  articles,
}: ArticlesSectionProps) {
  return (
    <section className="content-section">
      <h2>{heading}</h2>

      <div className="articles-grid">
        {articles.map((article) => (
          <article key={article.id} className="content-card">
            {typeof article.image === "object" && article.image?.url && (
              <img src={article.image.url} alt={article.image.alt} />
            )}

            <div className="card-content">
              <h3>
                <Link href={`/articles/${article.id}`}>{article.title}</Link>
              </h3>

              <p>{article.subtitle}</p>

              <Link className="card-link" href={`/articles/${article.id}`}>
                Read article →
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
