import { defineContentConfig, defineCollection, z } from "@nuxt/content";

export default defineContentConfig({
  collections: {
    page: defineCollection({
      type: "page",
      source: "*.md",
    }),
    blog: defineCollection({
      type: "page",
      source: "blog/*.md",
      schema: z.object({
        publishedAt: z.string().default("2000-01-01"),
      }),
    }),
  },
});
