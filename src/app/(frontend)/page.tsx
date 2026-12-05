import { getPayload } from 'payload'
import config from '@payload-config'
import FilmNightBanner from '@/components/HomeBlocks/FilmNightBanner'
import ReviewsSection from '@/components/HomeBlocks/ReviewsSection'
import ArticlesSection from '@/components/HomeBlocks/ArticlesSection'

export const dynamic = 'force-dynamic'

export default async function HomePage() {
    const payload = await getPayload({ config })

    const homePage = await payload.findGlobal({
        slug: 'home-page',
        depth: 2,
    })

    return (
        <main>
            <h1 className="visually-hidden">Filmklubben Rulletekst</h1>

            {homePage.layout?.map((block) => {
    switch (block.blockType) {
        case 'filmNightBlock':
            return typeof block.filmNight === 'object' && block.filmNight ? (
                <FilmNightBanner
                    key={block.id}
                    filmNight={block.filmNight}
                />
            ) : null

        case 'reviewsBlock':
            return (
                <ReviewsSection
                    key={block.id}
                    heading={block.heading}
                    reviews={block.reviews.filter(
                        (review) => typeof review === 'object' && review !== null
                    )}
                />
            )

        case 'articlesBlock':
            return (
                <ArticlesSection
                    key={block.id}
                    heading={block.heading}
                    articles={block.articles.filter(
                        (article) => typeof article === 'object' && article !== null
                    )}
                />
            )

        default:
            return null
    }
})}
        </main>
    )
}