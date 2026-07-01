# AI_CONTEXT.md

This repository is intended to be developed with AI coding assistants such as Codex, Cline, Continue, and Claude Code.

## Mission
Build a production-grade SaaS platform for Real User Monitoring (RUM) and Clickstream Analytics.

## Technology Stack
- pnpm workspace monorepo
- TypeScript
- React + Vite + MUI
- NestJS
- Prisma ORM
- MySQL
- Publishable SDK: @vbg/rum-clickstream-sdk

## AI Working Rules

Before making changes:
1. Inspect the repository.
2. Read README.md, ARCHITECTURE.md, CONTRIBUTING.md and CODING_GUIDELINES.md.
3. Produce a short implementation plan.
4. Implement only the requested phase.

Coding principles:
- Prefer production quality over speed.
- Keep changes small and reviewable.
- Use strict TypeScript.
- Do not use `any` unless unavoidable.
- Do not introduce new dependencies without justification.
- Do not perform unrelated refactoring.
- Keep the browser SDK framework-agnostic.
- Validate all API input.
- Never collect sensitive data by default.

After implementation:
- Run lint, typecheck, build and tests where available.
- Summarize changed files.
- List risks and next steps.
