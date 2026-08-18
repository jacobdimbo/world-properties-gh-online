# World Properties LTD — Online Loan Management System v2.2 Web

This is the online/web adaptation of the working Electron + SQLite v2.2 foundation. It preserves the core concepts—customers, Ghana Card validation, 10-digit Ghana phone validation, loans, payments, branches, documents and reports—but uses PostgreSQL and browser-based pages so multiple authorized computers/branches can use the same central database.

## Stack
- Node.js + Express
- PostgreSQL
- EJS
- Express sessions stored in PostgreSQL
- bcrypt password hashing
- Helmet security headers

## Included
- Secure login and password recovery
- Dashboard
- Customer management
- Ghana Card PIN validation: GHA-XXXXXXXXX-X
- Phone validation: 10 digits beginning with 0
- Loan applications and status workflow
- Payments and automatic balances
- Branches
- Reports
- Documents with customer data auto-filled for printing
- Audit log foundation
- Your World Properties logo

## Run locally
1. Install Node.js 20+.
2. Create a PostgreSQL database (Supabase is a convenient hosted option).
3. Copy `.env.example` to `.env` and set `DATABASE_URL` and `SESSION_SECRET`.
4. Run `npm install`.
5. Run `npm start`.
6. Open http://localhost:3000.

Default development administrator:
- Username: admin
- Password: admin123
- Recovery code: WP-RECOVER-2026

Change these immediately in a real deployment. The online version stores password hashes, not plaintext passwords.

## GitHub + hosting
Push this folder to a private GitHub repository. Deploy the Node service to a host that supports Node and PostgreSQL (for example Render, Railway, or another managed platform), and use a managed PostgreSQL database such as Supabase/Postgres. GitHub is the source-code/release hub; it is not the database or Node runtime.

## Important production work before real customer data
- Change the default admin password and recovery code.
- Add role-based permissions for manager, loan officer, cashier and reports-only users.
- Enable HTTPS and production session cookies.
- Configure database backups and retention.
- Add rate limiting and account lockout for login/recovery.
- Review all loan/legal wording with the company before operational use.
