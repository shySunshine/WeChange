# weChange Project Development Guidelines & Context

## Project Overview
- **Project Name**: weChange
- **Description**: A platform for users to share and discuss fitness experiences.
- **Core Features**: Text/Image fitness posts (Square/Personal Profile), long-form experience sharing, adding friends, and 1v1 chat.

## Tech Stack & Strict Constraints (CRITICAL)
- **Package Manager**: MUST use `pnpm`. `npm` and `yarn` are STRICTLY FORBIDDEN. All installation commands must be `pnpm add <package>` or `pnpm install`.
- **Code Formatting & Linting**: MUST use `Biome` (`@biomejs/biome`). Do NOT introduce `ESLint` or `Prettier`.
- **Full-Stack Architecture**: Monorepo structure using pnpm workspace.
  - Client (`/apps/web`): Modern.js + React + TypeScript.
  - Server (`/apps/api`): NestJS + TypeScript.
  - Shared (`/packages/shared`): For shared TypeScript types, interfaces, and DTOs between frontend and backend.

## Architecture & Coding Guidelines
1. **Type Safety First**: Any data structure shared between frontend and backend must be defined in `/packages/shared` and reused across both sides.
2. **Backend (NestJS)**: 
   - Keep Controllers lightweight. All business logic must reside in Services.
   - Use Prisma as the ORM (highly TypeScript-friendly).
3. **Frontend (Modern.js)**: 
   - Prioritize functional components and React Hooks.
   - Focus on page skeleton and logic first; styling will be handled by the user later.

## System Instructions for Claude
- **Language Constraint**: Always reason and explain concepts, code structures, and error analyses in **Chinese**. However, all source code, variable names, comments, and commit messages MUST remain in English.
- Before executing any destructive commands (e.g., deleting multiple files, refactoring core directories), you MUST explain the action in Chinese and wait for user approval.
- After writing or modifying code, automatically run the relevant linting commands (e.g., `pnpm biome check --write`) to ensure compliance.
- When encountering errors, DO NOT rush to modify the code. Analyze the error stack trace first, explain the root cause in Chinese, and then propose a fix.