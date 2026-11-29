import type { Block } from 'payload'

export const ArticlesBlock: Block = {
    slug: 'articlesBlock',
    labels: {
        singular: 'Articles',
        plural: 'Articles',
    },
    fields: [
        {
            name: 'heading',
            type: 'text',
            required: true,
            defaultValue: 'Latest Articles',
        },
        {
            name: 'articles',
            type: 'relationship',
            relationTo: 'articles',
            hasMany: true,
            required: true,
        },
    ],
}