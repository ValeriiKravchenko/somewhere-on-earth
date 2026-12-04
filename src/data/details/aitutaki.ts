import type { ImageMetadata } from 'astro';
import type { EditorialSource, PlaceDetails, PlaceImage } from '../../types/place';

const heroAssets = import.meta.glob<ImageMetadata>('../../assets/places/aitutaki-hero.jpg', {
  eager: true,
  import: 'default',
});

const aitutakiHero = heroAssets['../../assets/places/aitutaki-hero.jpg'] as
  ImageMetadata | undefined;

const heroImage: PlaceImage | undefined = aitutakiHero
  ? {
      asset: aitutakiHero,
      alt: {
        en: 'Palm trees leaning over the turquoise lagoon and sandy shore of Aitutaki',
        ru: 'Пальмы над бирюзовой лагуной и песчаным берегом Аитутаки',
      },
      author: 'Julius Silver',
      sourceUrl: 'https://pixabay.com/ro/photos/insulele-cook-plaj%C4%83-palmieri-nisip-3998261/',
      license: 'Pixabay Content License',
    }
  : undefined;

const biodiversity: EditorialSource = {
  title: {
    en: 'Cook Islands National Environment Service — Biodiversity',
    ru: 'Экологическая служба Островов Кука — биоразнообразие',
  },
  url: 'https://environment.gov.ck/biodiversity/',
};

const kba: EditorialSource = {
  title: { en: 'Key Biodiversity Areas — Aitutaki', ru: 'Key Biodiversity Areas — Аитутаки' },
  url: 'https://www.keybiodiversityareas.org/en/site/factsheet/28542/site',
};

const conservation: EditorialSource = {
  title: {
    en: 'Cook Islands News — community re-establishes ra’ui',
    ru: 'Cook Islands News — восстановление традиции рауи',
  },
  url: 'https://www.cookislandsnews.com/internal/national/environment/outer-islands/aitutaki-community-re-establishes-traditional-raui-to-protect-marine/',
};

export const AITUTAKI_DETAILS: PlaceDetails = {
  ...(heroImage ? { heroImage } : {}),
  subtitle: {
    en: 'Between a volcanic island and a ring of coral',
    ru: 'Между вулканическим островом и коралловым кольцом',
  },
  sections: [
    {
      title: { en: 'Why is it special?', ru: 'Чем уникально это место?' },
      paragraphs: [
        {
          en: 'Aitutaki invites us to look beyond the colours of its lagoon. The island belongs to the southern Cook Islands, and its landscape brings together volcanic land and small coral islands surrounding a lagoon.',
          ru: 'Аитутаки предлагает взглянуть дальше красок его лагуны. Он относится к южной группе Островов Кука, а его ландшафт объединяет вулканическую сушу и небольшие коралловые островки вокруг лагуны.',
        },
        {
          en: 'The National Environment Service describes Aitutaki as an almost-atoll. Unlike a typical low coral atoll, it retains a volcanic island. This makes it a particularly interesting starting point for exploring island geography.',
          ru: 'Национальная экологическая служба относит Аитутаки к почти сформировавшимся атоллам (almost-atoll). В отличие от типичного низкого кораллового атолла, здесь сохранился вулканический остров. Это особенно интересная отправная точка для знакомства с географией островов.',
        },
      ],
      sources: [biodiversity, kba],
    },
    {
      title: { en: 'Read the landscape', ru: 'Учимся читать ландшафт' },
      paragraphs: [
        {
          en: 'A lagoon is a body of water partly separated from the open sea by a natural barrier. At Aitutaki, the arrangement of coral islands and the volcanic land helps us recognise this geographical feature. The small islands offer a different perspective on the same landscape.',
          ru: 'Лагуна — водное пространство, частично отделённое от открытого моря естественной преградой. На Аитутаки расположение коралловых островков и вулканической суши помогает увидеть эту географическую особенность. Маленькие островки позволяют взглянуть на тот же ландшафт с другой стороны.',
        },
      ],
      sources: [kba],
    },
    {
      title: { en: 'Preserve the beauty', ru: 'Сохраним красоту' },
      paragraphs: [
        {
          en: 'The lagoon is more than scenery: it is a living environment that local communities care for. Ra’ui is a traditional practice that can restrict the use of natural resources to allow them to recover. Local reporting describes its reintroduction in Aitutaki to protect marine life.',
          ru: 'Лагуна — не просто пейзаж, а живая среда, о которой заботятся местные жители. Рауи (ra’ui) — традиционная практика, позволяющая ограничивать использование природных ресурсов ради их восстановления. Местная пресса рассказывает о возобновлении этой практики на Аитутаки для защиты морской жизни.',
        },
        {
          en: 'When visiting, respect local restrictions and avoid disturbing coral and wildlife. The beauty we admire depends on how we treat it.',
          ru: 'Во время посещения соблюдай местные ограничения и не тревожь кораллы и животных. Красота, которой мы восхищаемся, зависит от нашего отношения к ней.',
        },
      ],
      sources: [conservation],
    },
  ],
};
