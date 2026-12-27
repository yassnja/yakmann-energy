import type { ImageMetadata } from 'astro';
import type { ReferencePhoto } from './establishments';
import manifest from '../assets/radiology-enhanced/manifest.json';

const images = import.meta.glob<{ default: ImageMetadata }>('../assets/radiology-enhanced/*.{png,webp}', { eager: true });
function asset(file: string): ImageMetadata {
  const image = images[`../assets/radiology-enhanced/${file}`]?.default;
  if (!image) throw new Error(`Missing enhanced photograph: ${file}`);
  return image;
}

// Correspondences were checked against the existing Al Hadika project photos.
// The original project files and extracted PDF photographs remain on disk.
export const enhancedRadiologyPhotos = manifest.photos.map(photo => ({
  ...photo,
  image: asset(photo.file),
  variants: photo.variants.map(variant => asset(variant.file)),
  source: { title: manifest.source, kind: 'enhanced' as const },
})) satisfies ReferencePhoto[];

export function enhancedRadiologyPhoto(id: string): ReferencePhoto {
  const photo = enhancedRadiologyPhotos.find(photo => photo.id === `al-hadika-${id}`);
  if (!photo) throw new Error(`Unknown enhanced photograph: ${id}`);
  return photo;
}

export function enhancedPhotoFor(image: ImageMetadata) {
  return enhancedRadiologyPhotos.find(photo => photo.image.src === image.src);
}
