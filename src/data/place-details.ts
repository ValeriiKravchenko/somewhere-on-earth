import type { PlaceDetails } from '../types/place';
import { AITUTAKI_DETAILS } from './details/aitutaki';

export const PLACE_DETAILS: Readonly<Partial<Record<string, PlaceDetails>>> = {
  aitutaki: AITUTAKI_DETAILS,
};
