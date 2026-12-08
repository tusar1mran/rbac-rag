---
title: CPBS Admission System — Online Applications with Manual Payment Verification
department: Developer Portfolio
---
## Overview
A bilingual (Bengali/English) Next.js 14 admission platform for the CPBS organization in Bangladesh. Students apply online, pay via bKash/Nagad/Rocket, and download PDF admit cards once an admin verifies the transaction. Includes a JWT-secured admin dashboard for managing applicants, schools, members, and database backups.

## Highlights
- End-to-end admission flow: online application, manual bKash/Nagad/Rocket verification, auto roll-number generation, and PDF admit card download with re-download support
- JWT + bcrypt admin dashboard with super-admin controls for applicants, schools, members, and CSV/Excel export via XLSX
- Server-rendered PDF admit cards generated with PDFKit and Puppeteer (Sparticuz Chromium) from an HTML template
- Type-safe data layer with Prisma 5 and PostgreSQL, versioned migrations, seed scripts, and built-in JSON backup/restore tooling
- Bilingual marketing site with shadcn/ui, Tailwind, Embla carousels, and Framer Motion animations, plus a keep-alive logging endpoint to prevent serverless DB cold starts

## Tech stack
Next.js 14, App Router, React, TypeScript, Prisma, PostgreSQL, Tailwind CSS, shadcn/ui, JWT, bcrypt, PDFKit, Puppeteer, Zod, React Hook Form, Framer Motion

## Links
Live site: https://cpbs.vercel.app
Portfolio page: https://tusharimran.vercel.app/projects/cpbs-admission-system
