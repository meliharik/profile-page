import { details } from '@/lib/data/details';
import { allProjects } from '@/lib/data/projects';
import { cardSize, projectCard } from '@/lib/project-card';

export const alt = 'A project by Melih Arık';
export const size = cardSize;
export const contentType = 'image/png';
export const dynamicParams = false;

export function generateStaticParams() {
  return allProjects
    .filter((project) => project.slug in details)
    .map((project) => ({ slug: project.slug }));
}

export default async function ProjectOpengraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return projectCard((await params).slug);
}
