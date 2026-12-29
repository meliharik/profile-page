import { cardSize, projectCard } from '@/lib/project-card';

export const alt = 'How Tartu rides its smart bikes, by Melih Arık';
export const size = cardSize;
export const contentType = 'image/png';

export default function TartuOpengraphImage() {
  return projectCard('tartu-smart-bike');
}
