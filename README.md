# Freelancer Jakaria — Digital Agency & Client Platform

A mobile-first, light-theme Next.js starter for an independent digital marketer operating an agency-style business platform.

## Included in this starter
- Public agency landing page with services, process, client-workroom introduction and contact CTA.
- Client login screen wired to Supabase email/password authentication when environment variables are configured.
- Private admin setup page placeholder.
- Supabase SQL schema for profiles, projects, updates, files, payment records, certificates and verified public metrics.
- Responsive light-only design with restrained CSS animation and reduced-motion support.

## Important scope and security note
This is a functional foundation, not a finished production SaaS. The admin dashboard, order-management UI, file upload/download flow, payment gateway, certificate PDF generation, notifications, and full role-management workflows still need implementation and testing. The `/admin` page is deliberately a setup placeholder and is NOT a secure admin console. Do not publish it as a working admin system until server-side authorization and database/storage policies have been completed and audited. Payment records are manual tracking only; no money is collected by this starter.

## Requirements
- Node.js 20.9 or later
- A Supabase project (optional for viewing the public landing page; required for authentication/data)

## Run locally
1. Extract the ZIP and open this folder in a terminal.
2. Install dependencies: `npm install`
3. Copy `.env.example` to `.env.local` and add your Supabase project URL and anon key.
4. In Supabase SQL Editor, review and run `supabase/schema.sql`.
5. Start the app: `npm run dev`
6. Open `http://localhost:3000`.

## Supabase setup
1. Create a Supabase project.
2. Enable Email authentication.
3. Run the SQL schema.
4. Create a private Storage bucket named `project-files`.
5. Add the environment variables from `.env.example`.
6. Create the first admin profile securely. Do not let public users choose their own `role`. Set the role to `admin` only through the Supabase SQL editor or a trusted server-side administrative process after creating your owner account.
7. Add and test Storage RLS policies before allowing client file uploads/downloads.

## Publish
### GitHub
Create a new repository, then:
```bash
git init
git add .
git commit -m "Initial Freelancer Jakaria platform"
git branch -M main
git remote add origin YOUR_GITHUB_REPOSITORY_URL
git push -u origin main
```

### Hosting
This is a Next.js application. Deploy to a host that supports Next.js server rendering (for example, Vercel or a compatible Node.js host). Cloudflare Pages static hosting is not a drop-in host for this server-rendered app; use Cloudflare Workers with the OpenNext adapter or choose a supported Next.js host. Configure the same environment variables in the host dashboard.

## Before production
- Implement server-side middleware/layout checks for admin and client routes.
- Add invitation-based client account creation and password reset.
- Build admin CRUD screens for projects, milestones, files, payments, metrics and certificates.
- Add private Storage bucket policies and signed download URLs.
- Generate certificate PDFs server-side only after a project is marked completed.
- Integrate a payment provider only after merchant onboarding and webhook verification.
- Add backups, rate limits, audit logs, email notifications, privacy policy and terms.
- Replace sample copy and add only real, verified portfolio items, metrics, contact details and social links.
- Test mobile layouts, accessibility, RLS, authentication, file permissions and deployment.

## Brand customization
Edit the content in `src/app/page.tsx` and visual tokens in `src/app/globals.css`. The displayed project counts are intentionally not fabricated; connect verified metrics from `site_metrics` before showing numerical claims.
