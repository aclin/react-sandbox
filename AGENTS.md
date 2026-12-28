# Repository Guidelines

## Project Structure & Module Organization

This repository is a React Router application using TypeScript. Application code lives in `app/`: route components are in `app/routes/`, shared layout in `app/root.tsx`, route registration in `app/routes.ts`, and practice components in `app/practice/`. Styles and static assets are kept alongside their related code or in `app/styles/`; public files such as the favicon belong in `public/`. The `build/` directory is generated and should not be edited by hand.

## Build, Test, and Development Commands

- `npm install` installs the dependencies declared in `package-lock.json`.
- `npm run dev` starts the local development server with hot reload (normally at `http://localhost:5173`).
- `npm run build` creates the production client and server bundles.
- `npm run start` serves the production build; run it after building.
- `npm run typecheck` regenerates React Router route types and runs TypeScript checks.

There is currently no test or lint script configured in `package.json`.

## Coding Style & Naming Conventions

Follow the existing TypeScript and React patterns. Use two spaces for indentation, semicolons, and double quotes in TypeScript/TSX. Name React components and component files with PascalCase where the existing practice modules do so; use lowercase or kebab-case for route and style files consistent with `app/routes/` and `app/styles/`. Keep route-specific UI near its route and extract reusable UI into `app/practice/` or another focused module. Prefer typed props and state, and keep styling in the existing CSS/SCSS files unless a component already uses another established approach.

## Testing Guidelines

No testing framework or test files are currently configured. For changes, run `npm run typecheck` and `npm run build`; manually check affected routes in the development server. If tests are introduced, use a clear `*.test.ts` or `*.test.tsx` suffix and add a documented package script.

## Commit & Pull Request Guidelines

Recent commits use short, imperative summaries, prefixed with the current branch name (for example, `feature-branch-1: Add /practice route`). Follow that pattern when relevant. Treat commits to the main branch with suspicion by confirming and suggesting to create a feature branch. Pull requests should explain the user-visible change, list validation performed, and include screenshots for visual changes. Link a related issue when one exists.

## Configuration & Security

Keep secrets and machine-specific settings out of source control. Review environment configuration and the Docker setup before changing deployment behavior; do not commit generated build output.

# Project Instructions

This is a React Router application built with create-react-router and TypeScript.

## React Router

- Use the `react-router` skill in
  `.agents/skills/react-router/` for React Router
  development tasks.
- Follow the skill's instructions and consult its
  reference files when relevant.
- Prefer the project's existing conventions
  over generic React patterns.

## Development

- Use TypeScript.
- Prefer functional components and React hooks.
- Follow the existing project structure.
- Avoid unnecessary dependencies.
