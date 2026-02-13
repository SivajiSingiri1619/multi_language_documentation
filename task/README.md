# Multi-language Documentation Portal

High-performance documentation portal built with Next.js (App Router), ISR, and i18n. The portal supports multiple versions, multiple languages, client-side search, and an API reference powered by Swagger UI.

## Features

- Incremental Static Regeneration (ISR) for documentation pages (60s revalidate).
- Internationalized routes with sub-paths for English, Spanish, French, and German.
- Client-side full-text search across all documentation content.
- Collapsible sidebar navigation with version switching.
- Table of contents with active-section highlighting.
- Copy-to-clipboard code blocks.
- API reference page rendered from a local OpenAPI spec.
- Dockerized development and production builds.

## Project Structure

- _docs/: Markdown documentation content organized by locale and version.
- public/locales/: UI translations for each locale.
- public/openapi.json: Sample OpenAPI 3.0 specification.
- src/app: App Router routes and layouts.
- src/components: UI components (sidebar, theme switcher, TOC, etc.).
- src/lib: Documentation and i18n helpers.

## Local Development

1. Install dependencies:

	npm install

2. Copy environment variables:

	cp .env.example .env

3. Start the dev server:

	npm run dev

The app runs at http://localhost:3000 and redirects to /en/docs/v1/introduction.

## Docker

Build and run with Docker Compose:

1. Copy environment variables:

	cp .env.example .env

2. Build and run:

	docker-compose up --build -d

The container exposes port 3000 and includes a health check at http://localhost:3000.

## Available Scripts

- npm run dev: Run the development server.
- npm run build: Build the production bundle.
- npm run start: Start the production server.
- npm run lint: Lint the project.

## Environment Variables

See .env.example for documented variables:

- NEXT_PUBLIC_SITE_URL: Base URL for the site.
- NEXT_PUBLIC_DOCS_REPO_URL: Repository URL for “Edit this page” links.

## Notes

- Documentation pages are generated from _docs/ and revalidated every 60 seconds.
- Localization is implemented via route segments (e.g., /es/docs/v1/introduction).
- Search is powered by FlexSearch and a server-generated index.
