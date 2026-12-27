import { radiologyGuide } from './establishments/radiology';
import { dialysisGuide } from './establishments/dialysis';
import { clinicGuide } from './establishments/clinic';
import type { EstablishmentGuide } from './establishments';

// Add a reviewed guide here to publish its page and downloadable checklist.
export const establishmentGuides: EstablishmentGuide[] = [radiologyGuide, dialysisGuide, clinicGuide];
