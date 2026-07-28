# Project name

Data Donation Consent Office

## One-sentence benefit

Helps people understand, give, review, and withdraw consent when donating data for public-interest research.

## Live demo

[Watch the short product demo](docs/demo.webm)

## Screenshots

![Data Donation Consent Office](docs/screenshot.png)

## Main features

- See data-donation consent records and their progress.
- Search by research purpose, steward, or status.
- Add a new consent record.
- Move a record through review to approval.
- See active consents and withdrawal reviews.
- Read participant rights on a separate page.

## Technology used

Vue powers the browser experience. Spring Boot powers the Java service. The project also uses Pinia, Vue Router, Vite, and automated tests.

## Installation instructions

You need Java 21, Maven, and a current version of Node.js.

```bash
cd backend
mvn spring-boot:run
```

In another terminal:

```bash
npm ci
npm run dev
```

Open `http://localhost:5173`.

## Commercial licensing/contact

For commercial use, partnership, or a tailored version, contact the repository owner through GitHub.

## Business problem and users

People need a clear and trusted way to control data they donate for research or public benefit. This product is useful for participants, hospitals, universities, research teams, recognised data organisations, and privacy staff.

## Key workflows

1. Review all consent records.
2. Find a study or data steward.
3. Add a new consent record.
4. Follow requests that need attention.
5. Move consent through review to approval.
6. Read participant rights and withdrawal guidance.

## Vue highlights

Vue provides separate consent and rights pages, searchable records, live totals, and status changes. Pinia keeps shared information consistent. Automated checks protect the data store.

## Java backend highlights

The Spring Boot service has real endpoints to list, search, create, and update consent records. It checks incoming information, returns clear errors, provides a health check, and includes Java tests.

## Architecture and state flow

The browser calls the Java service. The service checks each request and keeps the shared consent records. When a record is created or updated, the result returns and the browser changes immediately.

## Accessibility and responsive behaviour

The product uses clear navigation, labelled search, keyboard-friendly buttons, readable status text, and strong colour contrast. The workspace becomes a simple single-column layout on small screens.

## Verification commands

```bash
npm test
npm run build
cd backend && mvn test package
```

## Project structure

- `src/views` contains the consent and participant-rights pages.
- `src/store.ts` keeps shared consent information.
- `backend` contains the Java service, rules, and tests.
- `docs` contains the screenshot and product demo.

## Tradeoffs

The sample keeps records in memory and shows a simple consent path. A live service would require secure identity, detailed consent wording, protected storage, and reliable withdrawal processing.

## Roadmap

Add consent receipts, multilingual explanations, purpose limits, withdrawal history, study updates, role-based access, and links to trusted research systems.
