import type { GlobalConfig } from 'payload'

import { FilmNightBlock } from '../blocks/FilmNightBlock'
import { ReviewsBlock } from '../blocks/ReviewsBlock'
import { ArticlesBlock } from '../blocks/ArticlesBlock'

export const HomePage: GlobalConfig = {
    slug: 'home-page',
    access: {
        read: () => true,
    },
    fields: [
        {
            name: 'layout',
            type: 'blocks',
            blocks: [
                FilmNightBlock,
                ReviewsBlock,
                ArticlesBlock,
            ],
        },
    ],
}