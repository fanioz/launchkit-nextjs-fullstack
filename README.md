# Next.js Full-Stack Template

Production-ready Next.js 15 starter with authentication, database, and testing configured.

## What's Included

- **Next.js 15** with App Router
- **TypeScript** in strict mode
- **Tailwind CSS** for styling
- **Prisma** with PostgreSQL
- **NextAuth.js** for authentication
- **Vitest** for unit testing
- **Playwright** for E2E testing
- **GitHub Actions** CI/CD pipeline
- **ESLint + Prettier** configured

## Quick Start

```bash
# Install dependencies
npm install

# Set up environment variables
cp .env.example .env
# Edit .env with your DATABASE_URL and NEXTAUTH_SECRET

# Set up database
npx prisma migrate dev --name init
npx prisma generate

# Run development server
npm run dev
```

## Project Structure

```
src/
├── app/              # Next.js App Router
├── components/       # React components
├── lib/             # Utility functions
└── test/            # Test setup
e2e/                 # Playwright E2E tests
prisma/              # Database schema
```

## Available Scripts

```bash
npm run dev          # Start dev server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run test         # Run unit tests
npm run test:e2e     # Run E2E tests
npm run typecheck    # Type check
```

## Authentication

This template includes NextAuth.js configured and ready to use. To enable providers:

1. Add OAuth credentials to `.env`
2. Uncomment providers in `src/app/api/auth/[...nextauth]/route.ts`
3. Run the app and visit `/api/auth/signin`

## Database

Prisma is configured with a User model matching NextAuth.js requirements.

```bash
# Create a migration
npx prisma migrate dev --name your_migration

# Generate Prisma Client
npx prisma generate

# Open Prisma Studio
npx prisma studio
```

## Testing

```bash
# Unit tests with Vitest
npm run test

# E2E tests with Playwright
npm run test:e2e

# Watch mode
npm run test -- --watch
```

## Deployment

This template is ready to deploy to Vercel:

1. Push your code to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy!

---

Built with [LaunchKit](https://github.com/benihkode/launchkit) — Quality-first, zero bloat
