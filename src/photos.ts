import type { ImageMetadata } from 'astro';
import descriptions from './photo-descriptions.txt?raw';

// Photos show in file-name order. To add one, drop it in the folder with the next number.
const inOrder = (files: Record<string, { default: ImageMetadata }>) =>
  Object.keys(files)
    .sort()
    .map((name) => files[name].default);

// photo-descriptions.txt says what each photo shows, as "gallery/001: Farm fields under a blue sky".
const described = new Map(
  descriptions.split('\n').flatMap((line) => {
    const [, name, words] = line.match(/^([\w-]+\/[\w-]+): (.+)/) ?? [];
    return name ? [[name, words.trim()] as const] : [];
  }),
);
const withWords = (files: Record<string, { default: ImageMetadata }>) =>
  Object.keys(files)
    .sort()
    .map((path, i) => {
      const name = path.replace(/^\.\/assets\/|\.\w+$/g, '');
      return { src: files[path].default, alt: described.get(name) ?? `CanHelp photo ${i + 1}` };
    });

const thanksFiles = import.meta.glob<{ default: ImageMetadata }>('./assets/thanks/*', { eager: true });

export const photos = {
  gallery: withWords(import.meta.glob('./assets/gallery/*', { eager: true })),
  mission: withWords(import.meta.glob('./assets/mission-photos/*', { eager: true })),
  thanks: inOrder(thanksFiles),
};

/** 002-larr-sales.jpg thanks "larr-sales". The same name on a sponsor's logo links the two. */
export const thanked = Object.keys(thanksFiles)
  .sort()
  .map((name) => name.replace(/^.*\/\d*-?|\.\w+$/g, ''));
