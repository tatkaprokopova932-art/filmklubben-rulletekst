import type { CollectionConfig } from 'payload'

export const Registrations: CollectionConfig = {
  slug: 'registrations',
  
fields: [
  {
    name: 'name',
    type: 'text',
    required: true,
  },
  {
    name: 'email',
    type: 'email',
    required: true,
  },
  {
    name: 'age',
    type: 'number',
    required: true,
    min: 1,
  },
{
  name: 'filmNight',
  type: 'relationship',
  relationTo: 'film-nights',
  required: true,
},

],

}
