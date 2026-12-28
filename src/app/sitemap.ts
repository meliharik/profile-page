import type { MetadataRoute } from 'next';
import { SITE_UPDATED, SITE_URL } from '@/lib/data/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(SITE_UPDATED);
  return [
    { url: SITE_URL, lastModified, changeFrequency: 'monthly', priority: 1 },
    {
      url: `${SITE_URL}/projects`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/projects/tartu-smart-bike`,
      lastModified,
      changeFrequency: 'yearly',
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/uses`,
      lastModified,
      changeFrequency: 'yearly',
      priority: 0.5,
    },
  ];
}
