import type { CollectionConfig } from "payload";
import { APIError } from "payload";

export const Registrations: CollectionConfig = {
  slug: "registrations",
  admin: {
    useAsTitle: "name",
  },

  access: {
    create: () => true,
    read: ({ req }) => Boolean(req.user),
    update: ({ req }) => Boolean(req.user),
    delete: ({ req }) => Boolean(req.user),
  },

  indexes: [
    {
      fields: ["email", "filmNight"],
      unique: true,
    },
  ],

  hooks: {
    beforeChange: [
      async ({ data, req, operation }) => {
        if (operation !== "create") return data;
        data.email = data.email.trim().toLowerCase();

        const existing = await req.payload.find({
          collection: "registrations",
          where: {
            and: [
              { email: { equals: data.email } },
              { filmNight: { equals: data.filmNight } },
            ],
          },
          limit: 1,
          req,
        });

        if (existing.totalDocs > 0) {
          throw new APIError(
            "You are already registered for this film night.",
            400,
          );
        }

        return data;
      },
    ],
  },

  fields: [
    {
      name: "name",
      type: "text",
      required: true,
    },
    {
      name: "email",
      type: "email",
      required: true,
    },
    {
      name: "age",
      type: "number",
      required: true,
      min: 1,
    },
    {
      name: "filmNight",
      type: "relationship",
      relationTo: "film-nights",
      required: true,
    },
  ],
};
