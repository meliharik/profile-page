import { Suspense } from 'react';
import Link from 'next/link';
import {
  bikeTypes,
  stations,
  topRoutes,
  totals,
  tripsByHour,
  tripsByKm,
  tripsByMinutes,
} from '@/lib/data/tartu';
import { allProjects } from '@/lib/data/projects';
import { PERSON_ID, SITE_UPDATED_AT, SITE_URL } from '@/lib/data/site';
import { pageMetadata } from '@/lib/metadata';
import { A, Section, SectionTitle, SiteFooter, stagger } from '@/components/site';
import { Neighbours } from '@/components/project-page';
import { Bars, Columns, Numbers, Stats, TartuMap } from '@/components/tartu';
import { TrackClicks } from '@/components/TrackClicks';

const path = '/projects/tartu-smart-bike';
const url = `${SITE_URL}${path}`;
const title = 'How Tartu rides its smart bikes';
const description =
  "Four days of Tartu's bike share in July 2019: 19,307 trips, 515 bikes, 72 stations and 1.5 million GPS points, analysed in Python. When people ride, where, how far, and what the data cannot say.";

const repo = 'https://github.com/meliharik/tartu-bike-analysis';
// The project's own page. It now shows the second version, the whole month.
const gallery = 'https://meliharik.github.io/tartu-bike-analysis/';
// The scripts and the report behind the numbers on this page.
const firstVersion = 'https://github.com/meliharik/tartu-bike-analysis/tree/v1-2025';
// The city's open data behind the analysis. Its licence asks for this credit.
const dataset = 'https://andmed.eesti.ee/datasets/tartu-linnavalitsuse-andmekogud-rattaringlus';
const project = 'Tartu Smart Bike analysis';

export const metadata = pageMetadata({
  title,
  description,
  path,
  // Drawn by opengraph-image.tsx in this folder.
  image: { url: `${path}/opengraph-image`, alt: `${title}, by Melih Arık` },
});

// The projects listed before and after this one on /projects.
const at = allProjects.findIndex((item) => item.slug === 'tartu-smart-bike');
const previous = allProjects[(at - 1 + allProjects.length) % allProjects.length];
const next = allProjects[(at + 1) % allProjects.length];

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Article',
      '@id': `${url}#article`,
      headline: title,
      description,
      url,
      mainEntityOfPage: url,
      inLanguage: 'en',
      dateModified: SITE_UPDATED_AT,
      author: {
        '@type': 'Person',
        '@id': PERSON_ID,
        name: 'Melih Arık',
        url: SITE_URL,
      },
      about: ['Bike sharing', 'Tartu', 'Urban mobility', 'Data analysis'],
      isBasedOn: [repo, dataset],
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Melih Arık',
          item: SITE_URL,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Projects',
          item: `${SITE_URL}/projects`,
        },
        { '@type': 'ListItem', position: 3, name: title, item: url },
      ],
    },
  ],
};

const count = (value: number) => value.toLocaleString('en-US');
const hour = (value: number) => `${String(value).padStart(2, '0')}:00`;

const hours = tripsByHour.map((_, i) => `${hour(i)} to ${hour((i + 1) % 24)}`);
const minutes = tripsByMinutes.map((_, i, all) =>
  i === all.length - 1 ? 'over an hour' : `${i * 5} to ${i * 5 + 5} minutes`,
);
const kilometres = tripsByKm.map((_, i, all) =>
  i === all.length - 1 ? 'over 10 km' : `${i} to ${i + 1} km`,
);

const busiest = stations.slice(0, 10);
const [first, second] = stations;
const lead = Math.round(((first.starts + first.ends) / (second.starts + second.ends) - 1) * 100);

// What the analysis did beyond the counts, each with what came out of it.
const methods = [
  {
    name: 'Station network',
    text: `As a graph the system is tightly knit: ${count(totals.pairsUsed)} of the ${count(totals.pairsPossible)} possible station pairs were ridden at least once, and no station is more than three rides from another. PageRank puts Uueturu first, then Soola and Pirogovi plats. Louvain finds three communities, only weakly apart (modularity 0.18).`,
  },
  {
    name: 'Route clustering',
    text: 'Clustering sorts 1,256 station pairs into five kinds of route. The smallest group is the busiest: 20 routes that carry 62 trips each, while half of all the pairs see fewer than nine.',
  },
  {
    name: 'Bike clustering',
    text: 'Grouped by how much they were used, the 515 bikes fall into three clusters of 233, 74 and 208. The split is soft (silhouette 0.31): usage is a spectrum, not three kinds of bike.',
  },
  {
    name: 'Unusual trips',
    text: 'An Isolation Forest set to flag one trip in twenty picks out the long ones: 84 minutes and 7.6 km on average, against 19 minutes and 2.8 km for the rest.',
  },
  {
    name: 'Statistical tests',
    text: 'The gap between electric and regular bikes holds up in a t-test (p below 0.0001), and trips differ by time of day in an ANOVA: mornings are the shortest at 16 minutes, evenings the longest at 25.',
  },
  {
    name: 'Demand forecast',
    text: 'The weak part. A SARIMA model on trips per hour is off by 171 trips an hour on average, when the average hour has 89. Two pairs of days with five empty days between them are not enough to learn from.',
  },
];

// What the second version of the project found, in its own words.
const wholeMonth = [
  {
    name: '137,047 rides in 31 days',
    text: 'Each bike went out seven times a day. Trondheim, a city twice the size, needed all of 2023 for a similar number.',
  },
  {
    name: 'More than a third of the rides were for the ride',
    text: '37 percent took far longer than the way needed, twice as many as in Oslo, Bergen, Trondheim or Helsinki.',
  },
  {
    name: 'The motor cancels the hill',
    text: 'On a regular bike a two percent slope costs 23 percent more time than the way down. On an electric bike it costs nothing that can be measured.',
  },
  {
    name: 'Riders pay ten percent extra for a calmer street',
    text: 'A metre beside heavy traffic feels like 1.8 metres, a metre on a cycle path like 0.7.',
  },
  {
    name: 'One night there was a stand called Metallica',
    text: '178 bikes came to the concert of 18 July.',
  },
];

const limits = [
  'It is four days: two Thursdays and two Fridays, 18, 19, 25 and 26 July 2019. There is no weekend in it and no other season. The second version of the project covers the whole month.',
  'The data names bikes, not riders. So the clusters describe bikes, and nothing here says how many people ride or how often.',
  'No trip starts between 01:00 and 05:00, although bikes are returned in those hours.',
  `${totals.free}% of the trips cost nothing, so there is nothing to learn about prices.`,
];

// Each section sits in its own Suspense boundary. Nothing here waits for
// anything: the boundaries only let React hydrate the page a section at a time
// instead of in one long task.
export default function TartuSmartBike() {
  return (
    <main className="mx-auto max-w-2xl px-6 py-24 sm:py-32">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
        }}
      />
      <TrackClicks />
      <div className="animate-enter" style={stagger(0)}>
        <Link
          href="/projects"
          className="text-sm text-neutral-500 transition-colors hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100"
        >
          ← Projects
        </Link>
        <h1 className="mt-6 text-2xl font-medium tracking-tight text-neutral-900 dark:text-neutral-100">
          {title}
        </h1>
        <p className="mt-3 leading-relaxed text-neutral-600 dark:text-neutral-400">
          Tartu Smart Bike is the bike share of Tartu, Estonia. This is what four days of it look
          like in the data: every trip, and the GPS trace of every bike. I cleaned it and analysed
          it in Python with pandas, scikit-learn and NetworkX.
        </p>
        <p className="mt-3 leading-relaxed text-neutral-600 dark:text-neutral-400">
          The project has grown since. Its second version follows all 137,047 rides of the month,
          11,921 of them street by street, and belongs to{' '}
          <A href="/projects/nordic-bikes">Nordic bikes</A>. What it found is{' '}
          <A href="#whole-month">further down</A>.
        </p>
        <p className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-sm">
          <A href={repo} project={project} arrow>
            Code on GitHub
          </A>
          <A href={gallery} project={project} arrow>
            The whole month
          </A>
        </p>
        <div className="mt-10">
          <Stats
            items={[
              { value: count(totals.trips), label: 'trips' },
              { value: count(totals.bikes), label: 'bikes' },
              { value: count(totals.stations), label: 'stations' },
              { value: '1.5M', label: 'GPS points' },
            ]}
          />
        </div>
      </div>

      <Suspense>
        <Section title="Where the bikes went" index={1}>
          <TartuMap />
          <Numbers
            summary={`All ${totals.stations} stations as a table`}
            head={['Station', 'Starts', 'Ends']}
            rows={stations.map((station) => [station.name, station.starts, station.ends])}
          />
        </Section>
      </Suspense>

      <Suspense>
        <Section title="When" index={2}>
          <p className="mb-6 leading-relaxed text-neutral-600 dark:text-neutral-400">
            The morning rush is modest. The real peak comes after work: {count(tripsByHour[17])}{' '}
            trips start between 17:00 and 18:00, and every hour until 22:00 stays above 1,300.
          </p>
          <Columns
            values={tripsByHour}
            ticks={[0, 500, 1000, 1500]}
            top={1900}
            names={hours}
            axis={tripsByHour.map((_, i) => (i % 3 === 0 ? String(i).padStart(2, '0') : ''))}
            mark={17}
            unit="trips"
            label={`Trips by the hour they start in. The peak is ${count(tripsByHour[17])} trips between 17:00 and 18:00.`}
          />
          <Numbers
            summary="The hours as a table"
            head={['Starting', 'Trips']}
            rows={tripsByHour.map((trips, i) => [hours[i], trips])}
          />
        </Section>
      </Suspense>

      <Suspense>
        <Section title="How long and how far" index={3}>
          <p className="mb-6 leading-relaxed text-neutral-600 dark:text-neutral-400">
            Half of the trips are over within {Math.round(totals.medianMinutes)} minutes and{' '}
            {totals.medianKm.toFixed(1)} km. {Math.round(totals.oneWay)}% end at a different station
            from the one they started at.
          </p>
          <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2">
            <div>
              <h3 className="mb-4 text-xs text-neutral-500 dark:text-neutral-400">
                Trips by length, in minutes
              </h3>
              <Columns
                values={tripsByMinutes}
                ticks={[0, 1000, 2000, 3000, 4000]}
                top={4700}
                names={minutes}
                axis={tripsByMinutes.map((_, i, all) =>
                  i === all.length - 1 ? '60+' : i % 3 === 0 ? String(i * 5) : '',
                )}
                unit="trips"
                label="Trips by length. Most take 5 to 10 minutes; a few run past an hour."
              />
              <Numbers
                summary="As a table"
                head={['Length', 'Trips']}
                rows={tripsByMinutes.map((trips, i) => [minutes[i], trips])}
              />
            </div>
            <div>
              <h3 className="mb-4 text-xs text-neutral-500 dark:text-neutral-400">
                Trips by distance, in km
              </h3>
              <Columns
                values={tripsByKm}
                ticks={[0, 1000, 2000, 3000, 4000]}
                top={4700}
                names={kilometres}
                axis={tripsByKm.map((_, i, all) =>
                  i === all.length - 1 ? '10+' : i % 2 === 0 ? String(i) : '',
                )}
                unit="trips"
                label="Trips by distance. Most cover 1 to 2 km, and few go past 5."
              />
              <Numbers
                summary="As a table"
                head={['Distance', 'Trips']}
                rows={tripsByKm.map((trips, i) => [kilometres[i], trips])}
              />
            </div>
          </div>
        </Section>
      </Suspense>

      <Suspense>
        <Section title="Electric and regular" index={4}>
          <p className="mb-6 leading-relaxed text-neutral-600 dark:text-neutral-400">
            Three in four bikes are electric, and they do more of the work. An electric bike made{' '}
            {Math.round(bikeTypes[0].trips / bikeTypes[0].bikes)} trips in the four days, a regular
            one {Math.round(bikeTypes[1].trips / bikeTypes[1].bikes)}, and the trips on it were
            longer.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm tabular-nums">
              <thead>
                <tr className="text-xs text-neutral-500 dark:text-neutral-400">
                  <th scope="col" className="pb-2 font-normal">
                    <span className="sr-only">Bike</span>
                  </th>
                  {['Bikes', 'Trips', 'Trips per bike', 'Average trip'].map((name) => (
                    <th key={name} scope="col" className="pb-2 pl-4 text-right font-normal">
                      {name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {bikeTypes.map((type) => (
                  <tr
                    key={type.name}
                    className="border-t border-neutral-200 dark:border-neutral-800"
                  >
                    <th
                      scope="row"
                      className="py-2.5 font-medium text-neutral-900 dark:text-neutral-100"
                    >
                      {type.name}
                    </th>
                    <td className="py-2.5 pl-4 text-right">{count(type.bikes)}</td>
                    <td className="py-2.5 pl-4 text-right">{count(type.trips)}</td>
                    <td className="py-2.5 pl-4 text-right">
                      {Math.round(type.trips / type.bikes)}
                    </td>
                    <td className="whitespace-nowrap py-2.5 pl-4 text-right">
                      {type.minutes.toFixed(1)} min · {type.km.toFixed(1)} km
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>
      </Suspense>

      <Suspense>
        <Section title="Stations and routes" index={5}>
          <p className="mb-6 leading-relaxed text-neutral-600 dark:text-neutral-400">
            {first.name}, in the centre, is the hub: {count(first.starts + first.ends)} trips start
            or end there, {lead}% more than at the next station. The busiest single route is out
            west, between {topRoutes[0].from} and {topRoutes[0].to}.
          </p>
          <h3 className="mb-4 text-xs text-neutral-500 dark:text-neutral-400">
            The ten busiest stations, by trips that start or end there
          </h3>
          <Bars
            label="The ten busiest stations by trips that start or end there."
            rows={busiest.map((station) => ({
              name: station.name,
              value: station.starts + station.ends,
              detail: `${count(station.starts)} starts · ${count(station.ends)} ends`,
            }))}
          />
          <h3 className="mb-3 mt-10 text-xs text-neutral-500 dark:text-neutral-400">
            The busiest routes, one way
          </h3>
          <ol className="grid gap-x-8 gap-y-1.5 text-sm sm:grid-cols-2">
            {topRoutes.map((route) => (
              <li
                key={`${route.from} ${route.to}`}
                className="flex items-baseline justify-between gap-3"
              >
                <span className="min-w-0 truncate text-neutral-700 dark:text-neutral-300">
                  {route.from} <span className="text-neutral-400 dark:text-neutral-500">→</span>{' '}
                  {route.to}
                </span>
                <span className="text-xs tabular-nums text-neutral-500 dark:text-neutral-400">
                  {route.trips}
                </span>
              </li>
            ))}
          </ol>
        </Section>
      </Suspense>

      <Suspense>
        <Section title="The rest of the first analysis" index={6}>
          <dl className="space-y-5">
            {methods.map((method) => (
              <div key={method.name}>
                <dt className="font-medium text-neutral-900 dark:text-neutral-100">
                  {method.name}
                </dt>
                <dd className="mt-1 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                  {method.text}
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
            These come from the first version of the project. Its scripts and its full report are
            kept{' '}
            <A href={firstVersion} project={project}>
              on their own branch
            </A>
            .
          </p>
        </Section>
      </Suspense>

      <Suspense>
        <Section title="What the whole month added" index={7} id="whole-month">
          <p className="mb-6 leading-relaxed text-neutral-600 dark:text-neutral-400">
            The second version starts again from the full month and matches the GPS traces to the
            streets. Some of what came out:
          </p>
          <dl className="space-y-5">
            {wholeMonth.map((finding) => (
              <div key={finding.name}>
                <dt className="font-medium text-neutral-900 dark:text-neutral-100">
                  {finding.name}
                </dt>
                <dd className="mt-1 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                  {finding.text}
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
            The rest, with maps of the streets people chose, is on{' '}
            <A href={gallery} project={project}>
              the page of the project
            </A>
            .
          </p>
        </Section>
      </Suspense>

      <Suspense>
        <Section title="What four days cannot say" index={8}>
          <ul className="space-y-2.5 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
            {limits.map((limit) => (
              <li key={limit} className="flex gap-3">
                <span
                  aria-hidden
                  className="mt-[0.6em] h-1 w-1 shrink-0 rounded-full bg-neutral-400 dark:bg-neutral-600"
                />
                <span>{limit}</span>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-xs leading-relaxed text-neutral-500 dark:text-neutral-400">
            Data: <A href={dataset}>Smart Bike statistics for July 2019</A>, published by Tartu City
            Government under{' '}
            <A href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</A>. I cleaned
            it, counted it and drew it; the numbers and the map on this page carry the same licence.
          </p>
        </Section>
      </Suspense>

      <section className="animate-enter mt-20" style={stagger(9)}>
        <SectionTitle>More projects</SectionTitle>
        <div className="mt-5">
          <Neighbours previous={previous} next={next} />
        </div>
      </section>

      <SiteFooter index={10} />
    </main>
  );
}
