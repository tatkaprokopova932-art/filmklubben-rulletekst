import { getPayload } from "payload";
import config from "@payload-config";
import Link from 'next/link'

export default async function HomePage() {
  const payload = await getPayload({ config });
  const articles = await payload.find({ collection: "articles" });

  return (
    <main>
      <h1>Filmklubben Rulletekst</h1>
      <p>Discover movies, read reviews, and join our film nights.</p>

      <h2>Latest Articles</h2>
      
{articles.docs.length === 0 ? (
  <p>No articles available yet.</p>
) : (
  articles.docs.map((article) => (
    <article key={article.id}>
      
<h3>
  <Link href={`/articles/${article.id}`}>
    {article.title}
  </Link>
</h3>

      <p>{article.subtitle}</p>
    </article>
  ))
)}

    </main>
  );
}
