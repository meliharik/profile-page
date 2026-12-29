import type { Metadata } from 'next';
import { SITE_URL } from '@/lib/data/site';

// The share card drawn by src/app/opengraph-image.tsx.
const shareImage = {
  url: '/opengraph-image',
  width: 1200,
  height: 630,
  alt: 'Melih Arık, Software Engineer',
};

/**
 * Metadata for a page below the home page.
 *
 * A page's own openGraph and twitter objects replace the ones from the root
 * layout as a whole, share image included. So a page that sets only a title
 * there ends up shared without a picture. This spells out all of it.
 */
export const pageMetadata = ({
  title,
  description,
  path,
  image,
}: {
  title: string;
  description: string;
  path: `/${string}`;
  /** A share card of the page's own, in place of the site's. */
  image?: { url: string; alt: string };
}): Metadata => {
  const url = `${SITE_URL}${path}`;
  const fullTitle = `${title} - Melih Arık`;
  const card = image ? { ...shareImage, ...image } : shareImage;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: 'website',
      siteName: 'Melih Arık',
      locale: 'en_US',
      title: fullTitle,
      description,
      url,
      images: [card],
    },
    twitter: {
      card: 'summary_large_image',
      creator: '@melihify',
      title: fullTitle,
      description,
      images: [card],
    },
  };
};
