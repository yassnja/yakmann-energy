import PhotoSwipeLightbox from 'photoswipe/lightbox';
import { projectGallery } from '../lib/gallery-items';

function readPhoto(link: HTMLAnchorElement) {
  const thumbnail = link.querySelector<HTMLImageElement>('img');
  return {
    src: link.href,
    width: Number(link.dataset.pswpWidth),
    height: Number(link.dataset.pswpHeight),
    project: link.dataset.galleryProject ?? '',
    alt: thumbnail?.alt ?? '',
    caption: link.dataset.galleryCaption ?? thumbnail?.alt ?? '',
    credit: link.dataset.gallerySource ?? '',
    msrc: thumbnail?.currentSrc || thumbnail?.src,
    element: link,
    thumbCropped: link.dataset.cropped === 'true',
  };
}

document.querySelectorAll<HTMLElement>('[data-photo-gallery]').forEach(root => {
  let opener: HTMLAnchorElement | null = null;
  let originalOverflow = '';
  const lightbox = new PhotoSwipeLightbox({
    pswpModule: () => import('photoswipe').catch(error => {
      // Preserve access to the original if loading the viewer fails.
      if (opener) window.location.assign(opener.href);
      throw error;
    }),
    mainClass: 'pswp--msi',
    bgOpacity: 1,
    spacing: 0.08,
    preload: [1, 1],
    returnFocus: false,
    trapFocus: true,
    escKey: true,
    arrowKeys: true,
    closeTitle: 'Fermer la galerie',
    zoomTitle: 'Agrandir ou réduire la photo',
    arrowPrevTitle: 'Photo précédente',
    arrowNextTitle: 'Photo suivante',
    errorMsg: 'Impossible de charger cette photo.',
    indexIndicatorSep: ' / ',
    // Reserve room for the caption instead of covering image details.
    paddingFn: viewport => ({ top: 64, bottom: viewport.x < 600 ? 150 : 115, left: viewport.x < 600 ? 8 : 64, right: viewport.x < 600 ? 8 : 64 }),
    maxZoomLevel: 1,
    secondaryZoomLevel: level => Math.min(1, level.fit * 2.5),
  });

  lightbox.on('uiRegister', () => {
    lightbox.pswp?.ui?.registerElement({
      name: 'project-caption',
      order: 9,
      isButton: false,
      appendTo: 'root',
      onInit: (element, pswp) => {
        const project = document.createElement('p');
        project.className = 'pswp__project-name';
        const caption = document.createElement('p');
        const source = document.createElement('small');
        const original = document.createElement('a');
        original.textContent = 'Ouvrir l’image ↗';
        original.target = '_blank';
        original.rel = 'noopener';
        element.setAttribute('aria-live', 'polite');
        element.setAttribute('aria-atomic', 'true');
        element.append(project, caption, source, original);
        const update = () => {
          const data = pswp.currSlide?.data;
          project.textContent = data?.project ?? '';
          caption.textContent = data?.caption ?? data?.alt ?? '';
          source.textContent = data?.credit ?? '';
          source.hidden = !source.textContent;
          original.href = data?.src ?? '';
        };
        pswp.on('change', update);
        update();
      },
    });
  });
  lightbox.on('afterInit', () => {
    originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.body.classList.add('gallery-is-open');
    lightbox.pswp?.element?.setAttribute('aria-label', `Galerie — ${opener?.dataset.galleryProject ?? 'Réalisations'}`);
  });
  lightbox.on('destroy', () => {
    document.body.style.overflow = originalOverflow;
    document.body.classList.remove('gallery-is-open');
    opener?.focus({ preventScroll: true });
  });
  lightbox.init();

  root.addEventListener('click', event => {
    if (!(event instanceof MouseEvent) || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = (event.target as Element).closest<HTMLAnchorElement>('a[data-gallery-image]');
    if (!link || !root.contains(link)) return;
    const gallery = projectGallery([...root.querySelectorAll<HTMLAnchorElement>('a[data-gallery-image]')].map(readPhoto), readPhoto(link));
    if (gallery.index < 0) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    lightbox.options.showHideAnimationType = reduced ? 'none' : 'zoom';
    lightbox.options.showAnimationDuration = reduced ? 0 : 320;
    lightbox.options.hideAnimationDuration = reduced ? 0 : 260;
    lightbox.options.zoomAnimationDuration = reduced ? 0 : 250;
    opener = link;
    // Dans une fiche ouverte, la visionneuse doit rester au-dessus du panneau.
    lightbox.options.appendToEl = link.closest<HTMLElement>('dialog[open]') ?? document.body;
    if (lightbox.loadAndOpen(gallery.index, gallery.items)) event.preventDefault();
  });
});
