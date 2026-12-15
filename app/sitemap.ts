import type { MetadataRoute } from "next";

const siteUrl = "https://codariadev.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteUrl,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${siteUrl}/codaria-saas`,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${siteUrl}/codaria-tickets`,
      changeFrequency: "monthly",
      priority: 0.9,
    },
  ];
}
