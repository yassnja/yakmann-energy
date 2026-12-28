import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
const media = gsap.matchMedia();
media.add('(prefers-reduced-motion: no-preference)', () => {
  const roots = [...document.querySelectorAll<HTMLElement>('[data-gallery-motion]')];
  // Les photos des panneaux ne suivent pas le défilement de la page : pas d'apparition.
  const pending = new Set(roots.flatMap(root => [...root.querySelectorAll<HTMLElement>('[data-gallery-card]')].filter(card => !card.closest('dialog'))));
  const animations = new Map<HTMLElement, gsap.core.Tween>();
  let frame = 0;
  function prepare() {
    let order = 0;
    pending.forEach(card => {
      // Closed service accordions and filtered families must stay untouched
      // until visible, otherwise their scroll positions would be incorrect.
      if (!card.getClientRects().length) return;
      const tween = gsap.fromTo(card, { opacity: 0, y: 26 }, {
        opacity: 1, y: 0, duration: .8, delay: (order++ % 3) * .065,
        ease: 'power3.out', clearProps: 'opacity,transform',
        scrollTrigger: { trigger: card, start: 'top 96%', once: true },
      });
      animations.set(card, tween);
      pending.delete(card);
    });
  }
  const refresh = () => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => { prepare(); ScrollTrigger.refresh(); });
  };
  const showFocused = (event: FocusEvent) => {
    const card = (event.target as Element).closest<HTMLElement>('[data-gallery-card]');
    if (card) animations.get(card)?.progress(1);
  };
  prepare();
  const observer = new MutationObserver(refresh);
  const resize = typeof ResizeObserver === 'function' ? new ResizeObserver(refresh) : undefined;
  roots.forEach(root => {
    observer.observe(root, { subtree: true, attributes: true, attributeFilter: ['hidden', 'open'] });
    resize?.observe(root);
    root.addEventListener('load', refresh, true);
    root.addEventListener('focusin', showFocused);
  });
  return () => {
    cancelAnimationFrame(frame);
    observer.disconnect();
    resize?.disconnect();
    // Reveals created later by an accordion or filter callback must also be
    // reverted when the user switches to reduced motion.
    animations.forEach(animation => animation.revert());
    roots.forEach(root => {
      root.removeEventListener('load', refresh, true);
      root.removeEventListener('focusin', showFocused);
    });
  };
});
