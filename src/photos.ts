import type { ImageMetadata } from 'astro';

// Photos show in file-name order. To add one, drop it in the folder with the next number.
const inOrder = (files: Record<string, { default: ImageMetadata }>) =>
  Object.keys(files)
    .sort()
    .map((name) => files[name].default);

const thanksFiles = import.meta.glob<{ default: ImageMetadata }>('./assets/thanks/*', { eager: true });

export const photos = {
  gallery: inOrder(import.meta.glob('./assets/gallery/*', { eager: true })),
  mission: inOrder(import.meta.glob('./assets/mission-photos/*', { eager: true })),
  thanks: inOrder(thanksFiles),
};

/** 002-larr-sales.jpg thanks "larr-sales". The same name on a sponsor's logo links the two. */
export const thanked = Object.keys(thanksFiles)
  .sort()
  .map((name) => name.replace(/^.*\/\d*-?|\.\w+$/g, ''));
