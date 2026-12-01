# Architecture

## MVP

Astro (статическая сборка, встроенная маршрутизация и Vite), React islands, TypeScript strict, Tailwind CSS, MapLibre GL JS и react-map-gl/maplibre. Astro Content Collections с проверяемыми схемами. Cloudflare для статического размещения. Один репозиторий, без отдельного backend.

Маршруты: /en/, /ru/, /{locale}/places/, /{locale}/places/{slug}/, /{locale}/explore/, /{locale}/films/. Корневой маршрут ведёт на выбранный язык по заранее определённому правилу. Добавить canonical, hreflang, sitemap и метаданные.

src/components — UI и карта; src/content — данные; src/pages — маршруты; src/layouts — шаблоны; src/lib — общая логика; tests — тесты. Карта загружается на клиенте, имеет текстовую альтернативу; подложка с обязательной атрибуцией. GeoJSON использует [longitude, latitude].

Сущности: Place (id, slug, locale, name, coordinates, country, categories, description, sources, images); Documentary (id, title, provider, url, language, placeIds, checkedAt); Image (url, author, license, source, alt). Стабильные идентификаторы связывают переводы и фильмы. Проверять ссылки между сущностями, диапазоны координат и уникальность slug.

## Позже

Supabase/PostgreSQL, Auth, RLS, избранное; TanStack Query для серверного состояния; OpenAPI и генерация клиента только при появлении собственного API. React Router только при необходимости отдельного SPA. Партнёры сначала через внешние ссылки, без собственной системы бронирования.

## Качество

Vitest для схем, фильтрации и преобразования координат; Playwright для перехода каталог → место и проверки карты/альтернативы. CI: установка по lockfile, типизация, тесты, сборка. Не хранить секреты в Git или клиентском коде.

## Sprint 1

Сначала Astro без React и Tailwind, три маршрута: / (выбор языка), /en/, /ru/. Карты, коллекции и автоматические тесты отложены.
