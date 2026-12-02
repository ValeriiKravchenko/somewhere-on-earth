import aitutaki from '../assets/places/aitutaki.jpg';
import rajaAmpat from '../assets/places/raja-ampat.jpg';
import moorea from '../assets/places/moorea.jpg';
import laDigue from '../assets/places/la-digue.jpg';
import madeira from '../assets/places/madeira.jpg';
import type { Place } from '../types/place';

export const PLACES: readonly Place[] = [
  {
    slug: 'aitutaki',
    name: { en: 'Aitutaki', ru: 'Аитутаки' },
    region: { en: 'Cook Islands', ru: 'Острова Кука' },
    summary: {
      en: 'A tropical island surrounded by a turquoise lagoon and small islets.',
      ru: 'Тропический остров с бирюзовой лагуной и небольшими островками.',
    },
    image: {
      asset: aitutaki,
      alt: {
        en: 'Palm trees and turquoise lagoon on Akitua Island, Aitutaki',
        ru: 'Пальмы и бирюзовая лагуна на островке Акитуа, Аитутаки',
      },
      author: 'Dindo94',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Akitua_spiaggia.jpg',
      license: 'CC BY-SA 4.0',
    },
    sourceUrl: 'https://cookislands.travel/islands/aitutaki',
  },
  {
    slug: 'raja-ampat',
    name: { en: 'Raja Ampat', ru: 'Раджа-Ампат' },
    region: { en: 'Indonesia', ru: 'Индонезия' },
    summary: {
      en: 'Green islands rising above the waters of the Piaynemo area.',
      ru: 'Зелёные острова, возвышающиеся над водами района Пиайнемо.',
    },
    image: {
      asset: rajaAmpat,
      alt: { en: 'Islands of Piaynemo in Raja Ampat', ru: 'Острова Пиайнемо в Раджа-Ампат' },
      author: 'Rolandandika',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Piaynemo_Raja_Ampat.jpg',
      license: 'CC BY-SA 4.0',
    },
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Piaynemo_Raja_Ampat.jpg',
  },
  {
    slug: 'moorea',
    name: { en: 'Moorea', ru: 'Муреа' },
    region: { en: 'French Polynesia', ru: 'Французская Полинезия' },
    summary: {
      en: 'A South Pacific island of green mountains, bays and a turquoise lagoon.',
      ru: 'Остров южной части Тихого океана с зелёными горами, бухтами и бирюзовой лагуной.',
    },
    image: {
      asset: moorea,
      alt: {
        en: 'Panoramic view of Moorea lagoon towards Tahiti',
        ru: 'Панорама лагуны Муреа в сторону Таити',
      },
      author: 'Alain.martre',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Lagon_de_Moorea.jpg',
      license: 'CC BY-SA 4.0',
    },
    sourceUrl:
      'https://tahititourisme.pf/en-pf/islands-and-archipelagos/the-society-islands/moorea/what-to-do-in-moorea/',
  },
  {
    slug: 'la-digue',
    name: { en: 'La Digue', ru: 'Ла-Диг' },
    region: { en: 'Seychelles', ru: 'Сейшелы' },
    summary: {
      en: 'An Indian Ocean island home to Anse Source d’Argent beach.',
      ru: 'Остров в Индийском океане, где находится пляж Анс-Сурс-д’Аржан.',
    },
    image: {
      asset: laDigue,
      alt: { en: 'Anse Source d’Argent beach on La Digue', ru: 'Пляж Анс-Сурс-д’Аржан на Ла-Диге' },
      author: 'Norbert Nagel / Wikimedia Commons',
      sourceUrl:
        'https://commons.wikimedia.org/wiki/File:Anse_Source_d%27Argent_-_La_Digue_-_Seychelles_-_01.jpg',
      license: 'CC BY-SA 4.0',
    },
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:Anse_Source_d%27Argent_-_La_Digue_-_Seychelles_-_01.jpg',
  },
  {
    slug: 'madeira',
    name: { en: 'Madeira', ru: 'Мадейра' },
    region: { en: 'Portugal', ru: 'Португалия' },
    summary: {
      en: 'An Atlantic island with mountainous landscapes and coastal scenery.',
      ru: 'Атлантический остров с горными и прибрежными пейзажами.',
    },
    image: {
      asset: madeira,
      alt: {
        en: 'Mountains of Madeira near Porto da Cruz',
        ru: 'Горы Мадейры около Порту-да-Круш',
      },
      author: 'Gerda Arendt',
      sourceUrl:
        'https://commons.wikimedia.org/wiki/File:Madeira_mountains_from_east_of_Porto_da_Cruz.jpg',
      license: 'CC0 1.0',
    },
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:Madeira_mountains_from_east_of_Porto_da_Cruz.jpg',
  },
];
