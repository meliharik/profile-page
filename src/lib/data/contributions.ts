// Pull requests merged into other people's projects. Lists of sites that
// link here (awesome-uses and the like) and client work are left out.
export interface Contribution {
  project: string;
  /** owner/name on GitHub. */
  repo: string;
  merged: number;
  /** What the work was, where it is more than a fix. */
  note?: string;
}

export const contributions: Contribution[] = [
  {
    project: 'Riverpod',
    repo: 'rrousselGit/riverpod',
    merged: 7,
    note: 'Turkish translation of the documentation',
  },
  { project: 'Swift Argument Parser', repo: 'apple/swift-argument-parser', merged: 1 },
  {
    project: 'The Composable Architecture',
    repo: 'pointfreeco/swift-composable-architecture',
    merged: 1,
  },
  { project: 'Flutter', repo: 'flutter/website', merged: 1 },
  { project: 'Flutter packages', repo: 'flutter/packages', merged: 1 },
  { project: 'TanStack Query', repo: 'TanStack/query', merged: 1 },
  { project: 'Zod', repo: 'colinhacks/zod', merged: 1 },
  { project: 'FlutterFire', repo: 'firebase/flutterfire', merged: 1 },
  { project: 'Kingfisher', repo: 'onevcat/Kingfisher', merged: 1 },
  { project: 'Coil', repo: 'coil-kt/coil', merged: 1 },
  { project: 'Astro', repo: 'withastro/docs', merged: 1 },
  { project: 'Hono', repo: 'honojs/website', merged: 1 },
  { project: 'Dart http', repo: 'dart-lang/http', merged: 1 },
  { project: 'Drift', repo: 'simolus3/drift', merged: 1 },
  { project: 'Flame', repo: 'flame-engine/flame', merged: 1 },
];

/** The list of that project's merged pull requests on GitHub. */
export const mergedUrl = (repo: string) =>
  `https://github.com/${repo}/pulls?q=is%3Apr+author%3Ameliharik+is%3Amerged`;

export const mergedTotal = contributions.reduce((sum, item) => sum + item.merged, 0);
