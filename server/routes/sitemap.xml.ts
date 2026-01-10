import { queryCollection } from "@nuxt/content/server";
import { SitemapStream, streamToPromise } from "sitemap";

export default defineEventHandler(async (event) => {
  const content = await queryCollection(event, "content").all();
  const blog = await queryCollection(event, "blog").all();
  const docs = await Promise.all([...content, ...blog]);

  const sitemap = new SitemapStream({
    hostname: "http://localhost:3000",
  });

  setHeader(event, "content-type", "application/xml");

  sitemap.write({ url: "/", changefreq: "monthly", priority: 1.0 });
  sitemap.write({ url: "/blog", changefreq: "monthly", priority: 0.9 });
  sitemap.write({ url: "/projects", changefreq: "monthly", priority: 0.9 });

  docs.forEach((doc: any) => {
    sitemap.write({
      url: doc.path,
      lastmod: doc.meta?.publishedAt || new Date(),
      changefreq: "monthly",
      priority: 0.8,
    });
  });

  sitemap.end();

  return streamToPromise(sitemap);
});
