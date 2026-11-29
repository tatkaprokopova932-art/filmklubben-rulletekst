import type { Block } from 'payload'

export const ReviewsBlock: Block = {
    slug: 'reviewsBlock',
    labels: {
        singular: 'Film Reviews',
        plural: 'Film Reviews',
    },
    fields: [
        {
            name: 'heading',
            type: 'text',
            required: true,
            defaultValue: 'Film Reviews',
        },
        {
            name: 'reviews',
            type: 'relationship',
            relationTo: 'reviews',
            hasMany: true,
            required: true,
        },
    ],
}