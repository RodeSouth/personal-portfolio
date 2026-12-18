import { defineCollection } from 'astro:content';
import { file } from 'astro/loaders';
import { z } from 'astro/zod';

/** The five library categories. Order here is the order of the filter buttons. */
export const CATEGORIES = [
  'Commercial & Brand',
  'Music Videos',
  'Short-Form & Social',
  'Narrative & Short Films',
  'Visual Studies & Personal',
] as const;

export type Category = (typeof CATEGORIES)[number];

/** Path to a file in public/, e.g. "/media/previews/x.mp4". */
const publicPath = (ext: RegExp) =>
  z.string().startsWith('/', 'Use a root-relative path into public/, e.g. /media/...').regex(ext);

/** Only YouTube or Vimeo embed URLs; loaded on click, never on page load. */
const embedUrl = z
  .url({ protocol: /^https$/ })
  .refine(
    (u) => /^(www\.)?(youtube\.com|youtube-nocookie\.com|player\.vimeo\.com)$/.test(new URL(u).hostname),
    'embedUrl must be a YouTube (youtube[-nocookie].com/embed/...) or Vimeo (player.vimeo.com/video/...) URL',
  );

/** Shape of the footage. Omit for landscape (16:9); set "vertical" for 9:16. */
export const ORIENTATIONS = ['landscape', 'vertical'] as const;
export type Orientation = (typeof ORIENTATIONS)[number];

/** Fields every card needs. */
const media = {
  title: z.string().min(1),
  /** Manual rank: 1 = strongest. Must be unique within the collection. */
  order: z.int().positive(),
  /** Short, muted, looping preview clip. */
  previewMp4: publicPath(/\.mp4$/i),
  /** Still shown before the preview loads, and if it fails. */
  poster: publicPath(/\.(jpe?g|png|webp|avif|svg)$/i),
  embedUrl,
  /** Optional in the JSON; always present (defaulted) in the typed data. */
  orientation: z.enum(ORIENTATIONS).default('landscape'),
  /** Set false to keep an unfinished/placeholder entry out of the site. */
  published: z.boolean().default(true),
};

const showreels = defineCollection({
  loader: file('src/data/showreels.json'),
  schema: z.object(media),
});

const projects = defineCollection({
  loader: file('src/data/projects.json'),
  schema: z.object({
    ...media,
    category: z.enum(CATEGORIES),
    /** e.g. "Director / Editor" */
    role: z.string().min(1),
    /** Client name, or project type when there is no client, e.g. "Personal" */
    clientOrType: z.string().min(1),
  }),
});

export const collections = { showreels, projects };
