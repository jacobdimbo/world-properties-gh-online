# GitHub → Online Deployment

## 1. GitHub
Create a PRIVATE repository, e.g. `world-properties-loan-management-online`.

```bash
git init
git add .
git commit -m "World Properties Online v2.2"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/world-properties-loan-management-online.git
git push -u origin main
```

`.gitignore` excludes `.env` and `node_modules`.

## 2. PostgreSQL
Create a managed PostgreSQL database. Supabase is one practical option. Copy its connection string into `DATABASE_URL`.

## 3. Web service
Create a Node web service from the GitHub repository on your hosting provider.
- Build command: `npm install`
- Start command: `npm start`
- Environment variables: `DATABASE_URL`, `SESSION_SECRET`, `NODE_ENV=production`

The server automatically creates the required tables on startup.

## 4. First login
Username: `admin`
Password: `admin123`
Recovery code: `WP-RECOVER-2026`

Change the password immediately after deployment.
