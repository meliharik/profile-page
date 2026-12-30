// Facts shared by the pages, the structured data, the sitemap and llms.txt.
export const SITE_URL = 'https://meliharik.dev';
export const BLOG_URL = 'https://blog.meliharik.dev';
export const PERSON_ID = `${SITE_URL}/#person`;

// The day the content last changed. Bump it with every content edit: the
// sitemap and the structured data report it to search engines.
export const SITE_UPDATED = '2026-12-29';

// The same day with a time and a zone, for the structured data. Google's
// profile page report does not accept a date on its own there.
export const SITE_UPDATED_AT = `${SITE_UPDATED}T00:00:00+00:00`;

export const profiles = {
  github: 'https://github.com/meliharik',
  linkedin: 'https://www.linkedin.com/in/melihify',
  x: 'https://x.com/melihify',
  instagram: 'https://www.instagram.com/melihifyy',
  medium: 'https://medium.com/@melihify',
  appStore: 'https://apps.apple.com/us/developer/melih-arik/id1664743894',
  googlePlay: 'https://play.google.com/store/apps/dev?id=4640663689263928767',
  calendar: 'https://cal.com/meliharik',
  email: 'hi@meliharik.dev',
};
