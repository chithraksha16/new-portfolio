import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://chithraksha.in";

  return [
    {
      url: baseUrl,
    },
    {
      url: `${baseUrl}/services`,
    },
    {
      url: `${baseUrl}/contact`,
    },
  ];
}