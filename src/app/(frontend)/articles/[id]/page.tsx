import { getPayload } from "payload";
import config from "@payload-config";
import { RichText } from "@payloadcms/richtext-lexical/react";
import Link from "next/link";
import { notFound } from "next/navigation";
import "../../ContentDetails.css";

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  if (!Number.isInteger(Number(id)) || Number(id) <= 0) {
    notFound();
  }

  const payloadConfig = await config;
  const payload = await getPayload({ config: payloadConfig });

  let article;

  try {
    article = await payload.findByID({
      collection: "articles",
      id: Number(id),
    });
  } catch {
    notFound();
  }

  return (
    <main className="detail-page">
      <article className="article-detail">
        <h1>{article.title}</h1>

        <p className="article-subtitle">{article.subtitle}</p>

        <div className="detail-meta">
          <div className="article-author">
            {typeof article.author === "object" &&
            article.author?.photo &&
            typeof article.author.photo === "object" &&
            article.author.photo.url ? (
              <img
                className="author-photo"
                src={article.author.photo.url}
                alt={article.author.photo.alt}
              />
            ) : (
              <img
                className="author-photo"
                src="/default-avatar.svg"
                alt="Default author avatar"
              />
            )}

            <div className="author-info">
              {typeof article.author === "object" &&
                article.author !== null && (
                  <p>Written by: {article.author.name}</p>
                )}

              {article.publishedAt && (
                <p>
                  Published:{" "}
                  {new Date(article.publishedAt).toLocaleDateString("en-GB", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                    timeZone: "UTC",
                  })}
                </p>
              )}
            </div>
          </div>
        </div>

        {typeof article.image === "object" && article.image?.url && (
          <img
            className="article-cover"
            src={article.image.url}
            alt={article.image.alt}
          />
        )}

        <div className="detail-content">
          <RichText data={article.content} />
        </div>

        <Link className="back-link" href="/articles">
          ← Back to articles
        </Link>
      </article>
    </main>
  );
}
