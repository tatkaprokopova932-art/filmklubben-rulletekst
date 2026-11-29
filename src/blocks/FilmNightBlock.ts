import type { Block } from 'payload'

export const FilmNightBlock: Block = {
    slug: 'filmNightBlock',
    labels: {
        singular: 'Film Night Banner',
        plural: 'Film Night Banners',
    },
    fields: [
        {
            name: 'filmNight',
            type: 'relationship',
            relationTo: 'film-nights',
            required: true,
        },
    ],
}