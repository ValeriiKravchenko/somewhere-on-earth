import type { ImageMetadata } from 'astro';
import type { Locale } from '../i18n/ui';

export type LocalizedText = Readonly<Record<Locale, string>>;

export type PhotoLicense = 'CC BY-SA 4.0' | 'CC0 1.0' | 'Pixabay Content License';

export interface PlaceImage {
  readonly asset: ImageMetadata;
  readonly alt: LocalizedText;
  readonly author: string;
  readonly sourceUrl: string;
  readonly license: PhotoLicense;
}

export interface Place {
  readonly slug: string;
  readonly name: LocalizedText;
  readonly region: LocalizedText;
  readonly summary: LocalizedText;
  readonly image: PlaceImage;
  readonly sourceUrl: string;
}

export interface EditorialSource {
  readonly title: LocalizedText;
  readonly url: string;
}

export interface PlaceSection {
  readonly title: LocalizedText;
  readonly paragraphs: readonly LocalizedText[];
  readonly sources: readonly EditorialSource[];
}

export interface PlaceDetails {
  readonly heroImage?: PlaceImage;
  readonly subtitle: LocalizedText;
  readonly sections: readonly PlaceSection[];
}
