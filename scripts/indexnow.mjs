// Tells Bing (and other IndexNow engines) that the site changed.
// Runs after every build, but only pings from a Netlify production deploy:
// a local or preview build would announce pages that are not live yet.
// Never fails the build.
import { readFileSync } from 'node:fs';

const KEY = '618c88d2543f4aec975837bdb9cae508';
const HOST = 'meliharik.dev';

// Every project has a page at /projects/<slug>. The slugs are read from the
// data file, so a new project is announced without a change here.
const slugs = [
  ...readFileSync(new URL('../src/lib/data/projects.ts', import.meta.url), 'utf8').matchAll(
    /^\s+slug: '([a-z0-9-]+)',$/gm
  ),
].map((match) => match[1]);

const URLS = [
  `https://${HOST}`,
  `https://${HOST}/projects`,
  ...slugs.map((slug) => `https://${HOST}/projects/${slug}`),
  `https://${HOST}/uses`,
];

if (process.env.CONTEXT !== 'production') {
  console.log(`IndexNow skipped (${process.env.CONTEXT ?? 'local build'})`);
  process.exit(0);
}

try {
  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({
      host: HOST,
      key: KEY,
      keyLocation: `https://${HOST}/${KEY}.txt`,
      urlList: URLS,
    }),
  });
  console.log(`IndexNow: ${res.status} ${res.statusText}`);
} catch (error) {
  console.log(`IndexNow failed: ${error.message}`);
}
