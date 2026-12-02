import type { ImageMetadata } from 'astro';
import type { Locale } from '../i18n/ui';

export type LocalizedText = Readonly<Record<Locale, string>>;

export interface Place {
  readonly slug: string;
  readonly name: LocalizedText;
  readonly region: LocalizedText;
  readonly summary: LocalizedText;
  readonly image: {
    readonly asset: ImageMetadata;
    readonly alt: LocalizedText;
    readonly author: string;
    readonly sourceUrl: string;
    readonly license: 'CC BY-SA 4.0' | 'CC0 1.0';
  };
  readonly sourceUrl: string;
}
