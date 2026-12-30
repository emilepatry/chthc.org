import type { ImageMetadata } from 'astro';

// Photos show in file-name order. To add one, drop it in the folder with the next number.
const inOrder = (files: Record<string, { default: ImageMetadata }>) =>
  Object.keys(files)
    .sort()
    .map((name) => files[name].default);

export const photos = {
  gallery: inOrder(import.meta.glob('./assets/gallery/*', { eager: true })),
  mission: inOrder(import.meta.glob('./assets/mission-photos/*', { eager: true })),
  thanksLeft: inOrder(import.meta.glob('./assets/thanks-left/*', { eager: true })),
  thanksRight: inOrder(import.meta.glob('./assets/thanks-right/*', { eager: true })),
};
