# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Next.js 15.3.3 application configured for deployment on Cloudflare Workers using OpenNext. The project uses:

- **React 19** with TypeScript
- **Tailwind CSS v4.1** for styling  
- **OpenNext Cloudflare adapter** for serverless deployment
- **App Router** architecture (Next.js 13+)

## Development Commands

### Core Development
- `npm run dev` - Start development server on localhost:3000
- `npm run build` - Build production application
- `npm run start` - Start production server locally
- `npm run check` - Run build + TypeScript type checking

### Code Quality
- `npm run lint` - Run ESLint with Next.js configuration

### Cloudflare Deployment
- `npm run cf-typegen` - Generate Cloudflare environment types
- `npm run deploy` - Build and deploy to Cloudflare Workers
- `npm run preview` - Build and preview locally before deploying

## Architecture

### Project Structure
```
src/
  app/              # Next.js App Router
    layout.tsx      # Root layout with font configuration
    page.tsx        # Homepage component
    globals.css     # Global styles with Tailwind
```

### Key Configuration Files
- `next.config.ts` - Next.js configuration with OpenNext Cloudflare integration
- `open-next.config.ts` - OpenNext Cloudflare adapter configuration
- `wrangler.jsonc` - Cloudflare Workers configuration
- `tsconfig.json` - TypeScript configuration with `@/*` path alias

### Font System
Uses Geist Sans and Geist Mono fonts via `next/font/google` with CSS custom properties:
- `--font-geist-sans`
- `--font-geist-mono`

### Styling
- Tailwind CSS v4.1 with PostCSS plugin
- CSS custom properties for font families
- Dark mode support with `dark:` classes

## Cloudflare Integration

The application is configured for Cloudflare Workers deployment via OpenNext:
- Build output transforms for Workers compatibility
- Assets served from `.open-next/assets` directory
- Worker script located at `.open-next/worker.js`
- Observability and source maps enabled
- Node.js compatibility mode enabled

## TypeScript Configuration

- Path alias `@/*` maps to `./src/*`
- Cloudflare environment types in `env.d.ts`
- Strict mode enabled
- Next.js plugin for enhanced IDE support