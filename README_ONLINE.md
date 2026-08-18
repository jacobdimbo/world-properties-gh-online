# World Properties LTD — Online v2.2

This project is the browser/server edition of the working World Properties LTD desktop v2.2 foundation.

## Local run

1. Install Node.js LTS.
2. Open this folder in VS Code.
3. Run `npm install`.
4. Run `npm start`.
5. Open `http://localhost:3000` in Chrome/Edge.
6. Login with the current development account: `admin / admin123`.

## Important

The local web build uses SQLite in `data/worldproperties.db`. For public production hosting, do not expose this development database directly. Use a managed PostgreSQL database and hashed passwords before putting real customer/loan records online.

Set these environment variables in production:
- `PORT`
- `SESSION_SECRET`
- `NODE_ENV=production`
- `DATA_DIR` (when using persistent local storage)

## Online architecture

Browser → Express API → database → documents/reports.

The existing customer, loan, payment, branch, report and document workflow from desktop v2.2 is reused through HTTP API calls instead of Electron IPC.
