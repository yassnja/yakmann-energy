import type { ImageMetadata } from 'astro';
import type { ReferencePhoto } from './establishments';
import manifest from '../assets/radiology-presentation/manifest.json';

const images = import.meta.glob<{ default: ImageMetadata }>('../assets/radiology-presentation/*.jpg', { eager: true });

// Only photographs checked against visible PDF pages are included. The PDF also
// embeds unused images from other slides; those are deliberately not attributed.
export const radiologyPhotos: ReferencePhoto[] = manifest.photos.map(photo => {
  const image = images[`../assets/radiology-presentation/${photo.file}`]?.default;
  if (!image) throw new Error(`Missing extracted radiology photograph: ${photo.file}`);
  return {
    id: photo.id, image, alt: photo.alt, caption: photo.caption,
    project: photo.project, location: photo.location, lotIds: photo.lotIds,
    source: { title: manifest.source.title, page: photo.pdfPage },
  };
});

export function radiologyPhoto(id: string): ReferencePhoto {
  const photo = radiologyPhotos.find(item => item.id === id);
  if (!photo) throw new Error(`Unknown radiology photograph: ${id}`);
  return photo;
}
