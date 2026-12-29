'use client';

import { useState } from 'react';
import { stationRadius, stations, type Station } from '@/lib/data/tartu';

const count = (value: number) => value.toLocaleString('en-US');

/**
 * The hover layer of the map. The stations sit too close together in the
 * centre to aim at one, so the pointer only has to be nearest to it.
 */
export function StationHover({ frame }: { frame: number }) {
  const [hit, setHit] = useState<Station | null>(null);

  const find = (event: React.PointerEvent<HTMLDivElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - box.left;
    const y = event.clientY - box.top;
    let nearest: Station | null = null;
    let reach = 30 ** 2;
    for (const station of stations) {
      const dx = (station.x / 100) * box.width - x;
      const dy = (station.y / 100) * box.height - y;
      if (dx * dx + dy * dy < reach) {
        reach = dx * dx + dy * dy;
        nearest = station;
      }
    }
    setHit(nearest);
  };

  return (
    <div
      className="absolute inset-0"
      onPointerMove={find}
      onPointerDown={find}
      onPointerLeave={() => setHit(null)}
    >
      {hit && (
        <>
          <span
            className="pointer-events-none absolute aspect-square -translate-x-1/2 -translate-y-1/2 rounded-full ring-2 ring-neutral-900 dark:ring-white"
            style={{
              left: `${hit.x}%`,
              top: `${hit.y}%`,
              width: `${((stationRadius(hit) * 2 + 3) / frame) * 100}%`,
            }}
          />
          <div
            role="status"
            className="pointer-events-none absolute z-10 whitespace-nowrap rounded-lg border border-neutral-200 bg-white px-2.5 py-1.5 text-xs text-neutral-600 shadow-lg dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-300"
            style={{
              left: `${hit.x}%`,
              top: `${hit.y}%`,
              transform: `translate(${hit.x < 30 ? '14px' : hit.x > 70 ? 'calc(-100% - 14px)' : '-50%'}, ${
                hit.x < 30 || hit.x > 70 ? '-50%' : hit.y < 20 ? '18px' : 'calc(-100% - 18px)'
              })`,
            }}
          >
            <p className="font-semibold text-neutral-900 dark:text-neutral-50">{hit.name}</p>
            <p className="tabular-nums">
              {count(hit.starts)} starts · {count(hit.ends)} ends
            </p>
          </div>
        </>
      )}
    </div>
  );
}
