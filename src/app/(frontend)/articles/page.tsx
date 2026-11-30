import { getPayload } from 'payload'
import config from '@payload-config'
import ArticlesSection from '@/components/HomeBlocks/ArticlesSection'

export const dynamic = 'force-dynamic'

export default async function ArticlesPage() {
    const payload = await getPayload({ config })

    const articles = await payload.find({
        collection: 'articles',
        sort: '-publishedAt',
        depth: 1,
        limit: 12,
    })

    return (
        <main>
            <ArticlesSection
                heading="All Articles"
                articles={articles.docs}
            />
        </main>
    )
}