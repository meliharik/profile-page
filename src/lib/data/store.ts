// What the App Store says about an app: its screenshots, version and rating.
//
// A project page asks the store when it is built and again once a day, so an
// update of the app shows up here by itself. The copy below is what the store
// said on 28 December 2026, and it is what a page falls back to when the store
// does not answer.

export interface StoreFacts {
  /** Screenshots, each an address without its size: see `shot()`. */
  shots: string[];
  version?: string;
  /** The day the current version came out, YYYY-MM-DD. */
  updated?: string;
  rating?: number;
  ratings?: number;
  sizeMb?: number;
  minimumOs?: string;
  /** How many languages the app is in, when more than one. */
  languages?: number;
  genre?: string;
}

/** The store's screenshots are all this shape: 1290 by 2796. */
export const SHOT_RATIO = 1290 / 2796;

/** A screenshot at a given width, as WebP. Apple's image server makes any size. */
export const shot = (base: string, width: number) => `${base}/${width}x0w.webp`;

const snapshot: Record<number, StoreFacts> = {
  // dreamspace
  6741022190: {
    shots: [
      'https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/0b/98/82/0b9882ab-07b3-5744-c3c3-c2d0c7f56ec8/01.png',
      'https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/85/72/af/8572af4b-c85a-b96f-59ec-aad8da5a10aa/02.png',
      'https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/4a/df/0d/4adf0d97-2762-4266-a1d5-700f90d4dd36/03.png',
      'https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/25/54/6c/25546c0d-7038-a5b8-ece1-9c634d2f533f/04.png',
      'https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/dc/b7/cb/dcb7cb6d-30d4-6703-2c89-f15fc98e938f/05.png',
    ],
    version: '1.4.2',
    updated: '2026-12-15',
    rating: 5,
    ratings: 2,
    sizeMb: 97,
    minimumOs: '15.0',
    genre: 'Lifestyle',
  },
  // smart-cv
  6529535628: {
    shots: [
      'https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/8a/30/d0/8a30d05d-4cbe-0a3f-6d53-271d3a77ae9a/01.png',
      'https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/50/8b/2c/508b2c2e-8705-2656-4c77-e166186dcdfe/02.png',
      'https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/73/47/4b/73474bac-c32b-8d75-aa7e-694427c65778/03.png',
      'https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/f7/9e/7c/f79e7cdb-1012-0b89-41a7-03b57af9f9d9/04.png',
      'https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/88/68/2a/88682a25-6389-6feb-1420-9b881ea25d2e/05.png',
      'https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/d6/81/aa/d681aaa5-8474-8aeb-3654-9d189b686498/06.png',
      'https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/50/90/61/5090616b-52f3-e53d-afaf-01ce11c361d8/07.png',
    ],
    version: '1.6.8',
    updated: '2026-12-28',
    rating: 4.79,
    ratings: 19,
    sizeMb: 171,
    minimumOs: '15.0',
    languages: 26,
    genre: 'Business',
  },
  // beatzy
  6742488919: {
    shots: [
      'https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/1c/a8/b2/1ca8b2a7-88a5-7e9e-4a3d-cac4e838cdf4/34.png',
      'https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/1c/ec/e4/1cece43f-a764-466e-21ea-f47d31a7c4a6/35.png',
      'https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/03/24/d5/0324d53f-6571-de9d-fe75-442c7455d842/36.png',
      'https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/35/13/9c/35139ccb-47cd-7798-5c22-e64205169ef8/37.png',
      'https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/06/c4/04/06c404fe-7365-0653-4b4a-83dc1a206932/38.png',
      'https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/b8/5e/3e/b85e3e26-b2d7-15a7-5520-8eb906c16863/39.png',
      'https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/ce/5a/f6/ce5af645-ac7e-72bf-7acf-847743959ea8/40.png',
      'https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/98/0f/c5/980fc5d3-112d-1720-3f10-795507a18126/41.png',
    ],
    version: '1.3.2',
    updated: '2026-10-07',
    rating: 4.8,
    ratings: 5,
    sizeMb: 67,
    minimumOs: '18.2',
    genre: 'Music',
  },
  // sumtube
  6740346388: {
    shots: [
      'https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/04/ad/84/04ad8416-469b-1dc8-d5d2-fd3a5c01e5b5/01.png',
      'https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/42/f6/79/42f67931-bae6-63b7-92fe-97891520f990/02.png',
      'https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/20/5e/07/205e0777-ce0f-f4dd-77ed-efa88895c543/03.png',
      'https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/43/a1/52/43a152f7-e274-6367-d865-980719db5717/04.png',
      'https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/07/ca/73/07ca7302-d99a-e607-db7f-73403baf225b/05.png',
      'https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/04/31/e4/0431e40f-1760-b1b1-6bcb-579482c37bab/06.png',
    ],
    version: '1.1.8',
    updated: '2026-12-14',
    rating: 5,
    ratings: 4,
    sizeMb: 98,
    minimumOs: '15.0',
    genre: 'Productivity',
  },
  // savemyposts
  6797859590: {
    shots: [
      'https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/a7/b2/72/a7b27229-6a8b-f61b-ed11-ecbc6d1786b3/01.png',
      'https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/4e/2f/e1/4e2fe12a-3287-6129-b89d-1a822db4a316/02.png',
      'https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/7c/b9/98/7cb99834-2487-9ec1-b99c-032bb811fb2b/03.png',
      'https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/c5/7e/b3/c57eb389-5c72-dc5f-c5a5-f272c1e34929/04.png',
      'https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/1e/33/ad/1e33ad2d-59dc-c03f-517e-f0b0313485d9/05.png',
      'https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/1b/e3/f6/1be3f674-567f-08ec-3f7c-cb8cd8da3769/06.png',
    ],
    version: '1.0.10',
    updated: '2026-12-28',
    sizeMb: 22,
    minimumOs: '17.0',
    genre: 'Productivity',
  },
  // lift
  6767822523: {
    shots: [
      'https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/3e/24/2b/3e242bb9-a96a-789f-6e89-2319705527f7/01.png',
      'https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/8f/a4/b1/8fa4b1ef-3450-da2b-ecde-94d0db7df798/02.png',
      'https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/db/28/9a/db289a2d-68f3-9f9f-00f9-e45dbd3dde4d/03.png',
      'https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/f7/20/f6/f720f69c-e8b9-77af-91bc-c7e452f21206/04.png',
      'https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/f9/6f/02/f96f026e-edc0-af03-fa0a-97a5d3ce1e17/05.png',
      'https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/e3/7f/23/e37f23fb-1138-8189-9571-b6b261c3434b/06.png',
    ],
    version: '1.0.7',
    updated: '2026-11-29',
    sizeMb: 49,
    minimumOs: '26.2',
    genre: 'Health & Fitness',
  },
  // questlock
  6846361959: {
    shots: [
      'https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/51/e7/50/51e7502b-7831-7043-1aa3-d7f3549dc6a0/01.png',
      'https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/f2/c4/35/f2c4358f-ed94-91bf-977f-ed5f5ae073a4/02.png',
      'https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/f6/9f/44/f69f4440-7238-8be3-0fce-5cced666650c/03.png',
      'https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/87/b8/eb/87b8eb23-aff1-0427-e435-e71a6819326c/04.png',
      'https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/43/3a/9f/433a9f10-227d-1ed2-3609-68b687d84126/05.png',
      'https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/63/b7/9e/63b79ef4-9c8e-87e8-f296-bc0f558d3791/06.png',
      'https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/91/a8/33/91a8332a-466d-4f1e-4746-32762c915e85/07.png',
      'https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/e8/de/72/e8de721e-08f2-30e3-e31f-89f053401e98/08.png',
      'https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/d9/97/24/d9972416-c40c-52d8-4e2e-e0cfa8acb65c/09.png',
      'https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/94/1d/21/941d2150-e1e1-1d50-e07a-9be79cc0ce1c/10.png',
    ],
    version: '1.0',
    updated: '2026-12-22',
    sizeMb: 21,
    minimumOs: '17.0',
    genre: 'Health & Fitness',
  },
  // ringo
  6842059163: {
    shots: [
      'https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/9f/b0/2e/9fb02e57-57a8-3d40-f398-ef1e9c245d41/01-logged.jpg',
      'https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/7d/ee/dd/7deeddb3-7754-df62-ef21-96fc40058310/02-month.jpg',
      'https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/db/52/a2/db52a2cd-c2a1-19f3-87e7-cf0a59434705/03-home.jpg',
      'https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/6a/d6/ac/6ad6acf4-bc32-069e-ead4-9103599fe598/04-insights.jpg',
      'https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/19/79/e6/1979e669-3b9b-051c-2d21-fc75da7ba6f5/05-payment.jpg',
      'https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/85/ab/f0/85abf03f-ecc9-b12d-92b1-b63e04e388c2/06-statement.jpg',
    ],
    version: '1.0.2',
    updated: '2026-12-23',
    sizeMb: 13,
    minimumOs: '26.0',
    genre: 'Finance',
  },
  // hetku
  6831986408: {
    shots: [
      'https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/b2/4d/bf/b24dbf64-0ea8-0940-4721-9334ca6cc3f7/01.png',
      'https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/bb/26/7d/bb267de5-5c44-92b0-e1ec-820d5b6a158e/02.png',
      'https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/d8/46/71/d84671ab-7f6f-624f-bcc5-737e80bba147/03.png',
      'https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/07/6e/9c/076e9cc1-b8a3-d35a-7652-3c1d3d200d1c/04.png',
      'https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/ad/ef/b3/adefb36e-7440-b87b-3423-e411e675f740/05.png',
      'https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/d1/30/04/d13004f8-d0b6-eefb-94eb-2b1771748762/06.png',
      'https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/f9/56/48/f956489e-a987-da3f-2e27-dfb6d1b6ce1c/07.png',
    ],
    version: '1.0.7',
    updated: '2026-12-24',
    sizeMb: 105,
    minimumOs: '17.0',
    languages: 7,
    genre: 'Navigation',
  },
};

const sizeless = (url: string) => url.replace(/\/\d+x\d+[a-z]*\.[a-z]+$/, '');

interface LookupResult {
  trackId?: number;
  screenshotUrls?: string[];
  version?: string;
  currentVersionReleaseDate?: string;
  averageUserRating?: number;
  userRatingCount?: number;
  fileSizeBytes?: string;
  minimumOsVersion?: string;
  languageCodesISO2A?: string[];
  primaryGenreName?: string;
}

const read = (app: LookupResult): StoreFacts => {
  const languages = app.languageCodesISO2A?.length ?? 0;
  return {
    shots: (app.screenshotUrls ?? []).map(sizeless),
    version: app.version,
    updated: app.currentVersionReleaseDate?.slice(0, 10),
    ...(app.userRatingCount ? { rating: app.averageUserRating, ratings: app.userRatingCount } : {}),
    sizeMb: app.fileSizeBytes ? Math.round(Number(app.fileSizeBytes) / 1e6) : undefined,
    minimumOs: app.minimumOsVersion,
    languages: languages > 1 ? languages : undefined,
    genre: app.primaryGenreName,
  };
};

/**
 * Every app in one request, so all the project pages share one answer. An app
 * the store leaves out, or sends without screenshots, keeps its saved copy.
 */
export async function storeFacts(): Promise<Record<number, StoreFacts>> {
  const ids = Object.keys(snapshot).join(',');
  try {
    const res = await fetch(`https://itunes.apple.com/lookup?id=${ids}&country=us`, {
      next: { revalidate: 86400 },
    });
    if (!res.ok) return snapshot;
    const results: LookupResult[] = (await res.json()).results ?? [];
    const fresh: Record<number, StoreFacts> = { ...snapshot };
    for (const app of results) {
      if (app.trackId && app.trackId in snapshot && app.screenshotUrls?.length) {
        fresh[app.trackId] = read(app);
      }
    }
    return fresh;
  } catch {
    return snapshot;
  }
}
