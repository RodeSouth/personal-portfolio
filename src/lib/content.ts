import { getCollection, type CollectionEntry } from 'astro:content';

type Ordered = 'showreels' | 'projects';

/**
 * Returns the published entries of a collection sorted by manual `order`
 * (1 = strongest). Entries with `"published": false` are left out.
 * Throws — failing the build — if two entries share an `order` value,
 * because the manual ranking would then be ambiguous (unpublished entries
 * are ignored, so a hidden draft can reuse a number).
 */
export async function getOrdered<C extends Ordered>(name: C): Promise<CollectionEntry<C>[]> {
  const entries = ((await getCollection(name)) as CollectionEntry<C>[]).filter((e) => e.data.published);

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
