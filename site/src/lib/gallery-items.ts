export interface GalleryItem {
  src: string;
  width: number;
  height: number;
  project: string;
}

// A photo may occur in several service lots. Keep one slide per image and
// isolate the clicked project, while retaining the clicked DOM thumbnail.
export function projectGallery<T extends GalleryItem>(items: T[], selected: T): { items: T[]; index: number } {
  const unique = new Map<string, T>();
  for (const item of items) {
    if (item.project !== selected.project || !item.src || !Number.isFinite(item.width) || !Number.isFinite(item.height) || item.width <= 0 || item.height <= 0) continue;
    if (!unique.has(item.src)) unique.set(item.src, item);
  }
  if (unique.has(selected.src)) unique.set(selected.src, selected);
  const slides = [...unique.values()];
  return { items: slides, index: slides.findIndex(item => item.src === selected.src) };
}
