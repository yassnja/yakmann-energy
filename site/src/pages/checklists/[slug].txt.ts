import type { APIRoute } from 'astro';
import { establishmentGuides } from '../../data/establishment-guides';
import type { EstablishmentGuide } from '../../data/establishments';

export function getStaticPaths() {
  return establishmentGuides.filter(guide => guide.checklist.length > 0).map(guide => ({ params: { slug: guide.slug }, props: { guide } }));
}

export const GET: APIRoute = ({ props }) => {
  const guide = props.guide as EstablishmentGuide;
  const text = [
    guide.title,
    `Checklist de préparation — version ${guide.checklistVersion}`,
    '',
    'Document indicatif : ne constitue ni une attestation de conformité ni une autorisation.',
    'À adapter au projet et à vérifier auprès des autorités compétentes et des spécialistes mandatés.',
    '',
    ...guide.checklist.map(item => `[ ] ${item.label}`),
    '',
    'Budget, délais et exigences applicables : [À VÉRIFIER] pour votre projet.',
    '',
    `Sources consultées le ${guide.reviewedAt} :`,
    ...guide.sources.map(source => `${source.label}\n${source.url}`),
    '',
  ].join('\n');
  return new Response(text, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
