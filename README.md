# Freelancer Dispute Management Prototype

**Live demo:** [https://fahadjavaid114.github.io/Freelancer-Dispute-Management-Prototype/](https://fahadjavaid114.github.io/Freelancer-Dispute-Management-Prototype/)

Originally created by Fahad Javaid as a Web Technologies quiz project, this React prototype explores case intake, conversation history and dispute status tracking for hypothetical freelance work.

The archived submission contains React pages and an empty backend entry point. No original Express API implementation survived. The published version uses an isolated in-memory demo; it is not a service that handles real disputes or money.

## What you can explore

- Create a fictional case with a project, participant aliases, sample amount and issue description.
- Browse cases and open details with local conversation history.
- Add a fictional reply as either participant.
- Use the demo admin screen to change Pending, Under Review and Resolved status.
- See live case counts in the dashboard when navigating back to it.

All data is reset when the browser reloads. The demo admin screen is intentionally unauthenticated. No real users, network API, database, settlement, payment or notifications are implemented. Never enter private or financial information.

The static build uses hash-based routes, so GitHub Pages can open a shared route or refresh it without a server-side route handler. As before, reloading clears the in-memory records.

## Local run setup

Clone the repository (or download its ZIP and open the extracted folder):

```sh
git clone https://github.com/fahadjavaid114/Freelancer-Dispute-Management-Prototype.git
cd Freelancer-Dispute-Management-Prototype
```

Use Node.js 22.12+ or a supported newer release.

```bash
cd frontend
npm ci
npm run dev
```

Open the local URL printed by Vite. No backend or environment variables are required.

```bash
npm test
npm run lint
npm run build
```

## Structure

- `frontend/src/pages/`: case list, intake, details, dashboard and demo admin.
- `frontend/src/services/api.js`: synthetic in-memory service and validation, replacing the unavailable API.
- `frontend/test/`: independent service tests.

The original React page concepts are retained. The demo service, validation, navigation, styling and tests were added during repository preparation. The empty backend scaffold, unused starter assets and generated dependencies are not included.

## GitHub Pages deployment

The published static assets are on `gh-pages`. Rebuild from `frontend/` using `npm ci` and `npm run build`, then publish only the generated `dist/` files and `.nojekyll`. Hash routing supports direct case links on static hosting.
