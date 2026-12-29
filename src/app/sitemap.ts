import type { MetadataRoute } from 'next';
import { allProjects, pageUrl } from '@/lib/data/projects';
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
    // One page for each project.
    ...allProjects.map((project) => ({
      url: pageUrl(project),
      lastModified,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
    {
      url: `${SITE_URL}/uses`,
      lastModified,
      changeFrequency: 'yearly',
      priority: 0.5,
    },
  ];
}
