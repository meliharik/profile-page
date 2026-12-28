// The charts of /projects/tartu-smart-bike. All of them are plain HTML and SVG
// drawn on the server: one colour, hairline grids, values on hover, and a
// table behind every chart for whoever cannot hover or see it.
import { mapFrame, stationRadius, stations, totals } from '@/lib/data/tartu';
import { StationHover } from '@/components/TartuStationHover';

const count = (value: number) => value.toLocaleString('en-US');

// The one series colour, stepped for each background.
const fill = 'bg-[#257de0] dark:bg-[#338ced]';
const quiet = 'text-neutral-500 dark:text-neutral-400';
const tip =
  'pointer-events-none absolute z-20 whitespace-nowrap rounded-lg border border-neutral-200 bg-white px-2.5 py-1.5 text-xs text-neutral-600 opacity-0 shadow-lg transition-opacity duration-100 group-hover:opacity-100 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-300';
const strong = 'font-semibold text-neutral-900 dark:text-neutral-50';

/** The headline numbers. */
export const Stats = ({ items }: { items: { value: string; label: string }[] }) => (
  <dl className="grid grid-cols-2 gap-x-6 gap-y-6 sm:grid-cols-4">
    {items.map((item) => (
      <div key={item.label} className="flex flex-col-reverse">
        <dt className={`mt-1 text-xs ${quiet}`}>{item.label}</dt>
        <dd className="text-2xl font-semibold tracking-tight text-neutral-900 dark:text-neutral-50">
          {item.value}
        </dd>
      </div>
    ))}
  </dl>
);

/** The numbers of a chart as a table, folded away under it. */
export const Numbers = ({
  summary,
  head,
  rows,
}: {
  summary: string;
  head: string[];
  rows: (string | number)[][];
}) => (
  <details className="mt-4">
    <summary
      className={`w-fit cursor-pointer text-xs ${quiet} transition-colors hover:text-neutral-900 dark:hover:text-neutral-100`}
    >
      {summary}
    </summary>
    <div className="mt-3 max-h-80 overflow-auto rounded-xl border border-neutral-200 dark:border-neutral-800">
      <table className="w-full text-left text-xs tabular-nums">
        <thead className="sticky top-0 bg-neutral-50 dark:bg-neutral-900">
          <tr>
            {head.map((name, i) => (
              <th
                key={name}
                scope="col"
                className={`px-3 py-2 font-medium text-neutral-700 dark:text-neutral-300 ${i ? 'text-right' : ''}`}
              >
                {name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row[0]} className="border-t border-neutral-200/70 dark:border-neutral-800">
              {row.map((cell, i) => (
                <td
                  key={i}
                  className={`px-3 py-1.5 ${i ? 'text-right' : 'text-neutral-800 dark:text-neutral-200'}`}
                >
                  {typeof cell === 'number' ? count(cell) : cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </details>
);

/**
 * Columns on one baseline. `ticks` are the gridlines, zero first; `top` is the
 * value at the top edge of the plot, a little above the tallest column.
 */
export const Columns = ({
  values,
  ticks,
  top,
  names,
  axis,
  mark,
  unit,
  label,
}: {
  values: number[];
  ticks: number[];
  top: number;
  /** What each column stands for, in full: "17:00 to 18:00". */
  names: string[];
  /** The text under each column. Leave it empty to skip one. */
  axis: string[];
  /** The column whose value is written on top of it. */
  mark?: number;
  unit: string;
  /** Read out in place of the drawing. */
  label: string;
}) => {
  const height = (value: number) => `${(value / top) * 100}%`;
  return (
    <div role="img" aria-label={label}>
      <div className="relative ml-9 h-44">
        {ticks.map((value) => (
          <div
            key={value}
            className={`absolute inset-x-0 border-t ${value ? 'border-neutral-200 dark:border-neutral-800' : 'border-neutral-300 dark:border-neutral-700'}`}
            style={{ bottom: height(value) }}
          >
            <span
              className={`absolute -left-9 w-7 -translate-y-1/2 text-right text-[11px] tabular-nums ${quiet}`}
            >
              {count(value)}
            </span>
          </div>
        ))}
        <div className="absolute inset-0 flex items-end gap-[2px]">
          {values.map((value, i) => (
            <div key={names[i]} className="group relative flex h-full flex-1 items-end justify-center">
              <div
                className={`w-full max-w-4 rounded-t-[4px] ${fill} transition-opacity group-hover:opacity-75`}
                style={{ height: height(value) }}
              />
              {i === mark && (
                <span
                  className="absolute text-[11px] font-medium tabular-nums text-neutral-900 dark:text-neutral-100"
                  style={{ bottom: `calc(${height(value)} + 4px)` }}
                >
                  {count(value)}
                </span>
              )}
              <span
                className={`${tip} bottom-full mb-1 ${
                  i < values.length / 4
                    ? 'left-0'
                    : i >= (values.length * 3) / 4
                      ? 'right-0'
                      : 'left-1/2 -translate-x-1/2'
                }`}
              >
                <span className={strong}>{count(value)}</span> {unit} · {names[i]}
              </span>
            </div>
          ))}
        </div>
      </div>
      <div className="ml-9 mt-1.5 flex gap-[2px]">
        {axis.map((text, i) => (
          <span
            key={i}
            className={`flex flex-1 justify-center whitespace-nowrap text-[11px] tabular-nums ${quiet}`}
          >
            {text}
          </span>
        ))}
      </div>
    </div>
  );
};

/** Ranked bars: a name, a bar and its number on each row. */
export const Bars = ({
  rows,
  label,
}: {
  rows: { name: string; value: number; detail: string }[];
  label: string;
}) => {
  const max = Math.max(...rows.map((row) => row.value));
  return (
    <ol aria-label={label} className="space-y-2">
      {rows.map((row) => (
        <li key={row.name} className="group relative flex items-center gap-3 text-sm">
          <span className="w-32 shrink-0 truncate text-neutral-700 dark:text-neutral-300 sm:w-36">
            {row.name}
          </span>
          <span className="flex min-w-0 flex-1 items-center gap-2">
            <span
              className={`h-3 rounded-r-[4px] ${fill} transition-opacity group-hover:opacity-75`}
              style={{ width: `${(row.value / max) * 82}%` }}
            />
            <span className="text-xs tabular-nums text-neutral-700 dark:text-neutral-300">
              {count(row.value)}
            </span>
          </span>
          <span className={`${tip} bottom-full left-32 mb-0.5 sm:left-36`}>{row.detail}</span>
        </li>
      ))}
    </ol>
  );
};

// Named on the map: far enough from each other to be read.
const named: Record<string, 'left' | 'right' | 'above' | 'below'> = {
  Uueturu: 'left',
  Vabadussild: 'right',
  Eeden: 'right',
  Veeriku: 'above',
  Lõunakeskus: 'below',
};

// Too close to another name to fit on a phone.
const wideOnly = ['Veeriku'];

// The drawing shrinks with the page, so its text is set larger on a phone to
// come out at about the same size.
const mapText = 'text-[19px] sm:text-[11px]';

/** The GPS trace of the four days with the stations on top. */
export const TartuMap = () => (
  <figure>
    <div
      className="relative -mx-2 text-[#257de0] dark:text-[#338ced] sm:mx-0"
      style={{ aspectRatio: `${mapFrame.width} / ${mapFrame.height}` }}
    >
      <div aria-hidden className="tartu-gps absolute inset-0" />
      <svg
        viewBox={`0 0 ${mapFrame.width} ${mapFrame.height}`}
        className="absolute inset-0 h-full w-full"
        role="img"
        aria-label={`Map of Tartu drawn from GPS points of the bikes, with the ${totals.stations} stations as circles. The busiest are in the centre: ${stations
          .slice(0, 3)
          .map((station) => station.name)
          .join(', ')}.`}
      >
        {stations.map((station) => (
          <circle
            key={station.name}
            cx={(station.x / 100) * mapFrame.width}
            cy={(station.y / 100) * mapFrame.height}
            r={stationRadius(station)}
            fill="currentColor"
            strokeWidth="1.5"
            className="stroke-white dark:stroke-neutral-950"
          />
        ))}
        {stations
          .filter((station) => station.name in named)
          .map((station) => {
            const side = named[station.name];
            const r = stationRadius(station) + 4;
            const x = (station.x / 100) * mapFrame.width;
            const y = (station.y / 100) * mapFrame.height;
            return (
              <text
                key={station.name}
                x={side === 'left' ? x - r : side === 'right' ? x + r : x}
                y={side === 'above' ? y - r : y}
                dominantBaseline={side === 'above' ? 'auto' : side === 'below' ? 'hanging' : 'central'}
                dy={side === 'below' ? r : 0}
                textAnchor={side === 'left' ? 'end' : side === 'right' ? 'start' : 'middle'}
                fontWeight="500"
                strokeWidth="3"
                strokeLinejoin="round"
                paintOrder="stroke"
                className={`${mapText} ${wideOnly.includes(station.name) ? 'hidden sm:inline' : ''} fill-neutral-900 stroke-white dark:fill-neutral-100 dark:stroke-neutral-950`}
              >
                {station.name}
              </text>
            );
          })}
        <g className="text-neutral-500 dark:text-neutral-400">
          <path
            d={`M12 ${mapFrame.height - 14}h${mapFrame.km}`}
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <text
            x={12 + mapFrame.km + 6}
            y={mapFrame.height - 14}
            dominantBaseline="central"
            fill="currentColor"
            className={mapText}
          >
            1 km
          </text>
        </g>
      </svg>
      <StationHover frame={mapFrame.width} />
    </div>
    <figcaption className={`mt-3 text-xs leading-relaxed ${quiet}`}>
      Each dot is a GPS point of a bike, one in a hundred of them. The circles are the{' '}
      {totals.stations} stations, sized by the trips that start or end there.
    </figcaption>
  </figure>
);
