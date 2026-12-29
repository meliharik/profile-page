// The picture a link to a project's page is shared with: its icon, its name
// and its one line, under a glow of its own colour.
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { Fragment, isValidElement } from 'react';
import { ImageResponse } from 'next/og';
import { glyphs } from '@/components/glyphs';
import { allProjects } from '@/lib/data/projects';

export const cardSize = { width: 1200, height: 630 };

// The image renderer does not know fragments, and some drawings are one.
const shapes = (drawing: React.ReactNode) =>
  isValidElement<{ children: React.ReactNode }>(drawing) && drawing.type === Fragment
    ? drawing.props.children
    : drawing;

export async function projectCard(slug: string) {
  const project = allProjects.find((item) => item.slug === slug);
  const accent = project?.accent ?? '#737373';
  const icon = project?.icon
    ? `data:image/png;base64,${(
        await readFile(join(process.cwd(), 'public', project.icon))
      ).toString('base64')}`
    : null;

  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '80px 88px',
        backgroundColor: '#0a0a0a',
        backgroundImage: `radial-gradient(900px 520px at 12% -10%, ${accent}66, transparent 70%)`,
        color: '#fafafa',
        fontFamily: 'sans-serif',
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        {icon ? (
          // Drawn into a picture by next/og, where next/image does not apply.
          // eslint-disable-next-line @next/next/no-img-element
          <img src={icon} alt="" width={128} height={128} style={{ borderRadius: 29 }} />
        ) : (
          <div
            style={{
              width: 128,
              height: 128,
              borderRadius: 29,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: `${accent}33`,
              color: accent,
            }}
          >
            <svg
              viewBox="0 0 24 24"
              width={72}
              height={72}
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {shapes(glyphs[project?.glyph ?? 'code'])}
            </svg>
          </div>
        )}
        <div style={{ fontSize: 84, fontWeight: 600, letterSpacing: '-2.5px', marginTop: 44 }}>
          {project?.title ?? 'Projects'}
        </div>
        <div
          style={{
            fontSize: 36,
            lineHeight: 1.35,
            color: '#a3a3a3',
            marginTop: 14,
            maxWidth: 940,
          }}
        >
          {project?.tagline ?? ''}
        </div>
      </div>
      <div style={{ fontSize: 26, color: '#737373' }}>Melih Arık · meliharik.dev</div>
    </div>,
    cardSize,
  );
}
