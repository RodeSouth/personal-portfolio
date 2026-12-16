import { getCollection, type CollectionEntry } from 'astro:content';

type Ordered = 'showreels' | 'projects';

/**
 * Returns a collection sorted by manual `order` (1 = strongest).
 * Throws — failing the build — if two entries share an `order` value,
 * because the manual ranking would then be ambiguous.
 */
export async function getOrdered<C extends Ordered>(name: C): Promise<CollectionEntry<C>[]> {
  const entries = (await getCollection(name)) as CollectionEntry<C>[];

  const seen = new Map<number, string>();
  for (const entry of entries) {
    const clash = seen.get(entry.data.order);
    if (clash) {
      throw new Error(
        `[${name}] Duplicate order ${entry.data.order}: "${clash}" and "${entry.id}". ` +
          `Each entry needs a unique order in src/data/${name}.json.`,
      );
    }
    seen.set(entry.data.order, entry.id);
  }

  return entries.toSorted((a, b) => a.data.order - b.data.order);
}
