import { getPayload } from 'payload'
import config from '@payload-config'
import ArticlesSection from '@/components/HomeBlocks/ArticlesSection'
import Pagination from '@/components/Pagination/Pagination'
import { notFound } from 'next/navigation'

export const dynamic = 'force-dynamic'

type ArticlesPageProps = {
    searchParams: Promise<{ page?: string | string[] }>
}

export default async function ArticlesPage({
    searchParams,
}: ArticlesPageProps) {
    const { page } = await searchParams
    const currentPage = Number(page ?? '1')

    if (
    Array.isArray(page) ||
    !Number.isSafeInteger(currentPage) ||
    currentPage < 1
) {
    notFound()
}


    const payload = await getPayload({ config })

    const articles = await payload.find({
        collection: 'articles',
        sort: '-publishedAt',
        depth: 1,
        limit: 12,
        page: currentPage,
    })

    if (currentPage > 1 && currentPage > articles.totalPages) {
    notFound()
}

    return (
    <main>
        <ArticlesSection
            heading="All Articles"
            articles={articles.docs}
        />

        <Pagination
            currentPage={currentPage}
            totalPages={articles.totalPages}
            basePath="/articles"
        />
    </main>
)
}