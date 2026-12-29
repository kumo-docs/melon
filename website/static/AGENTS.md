# Agent Guide

This file is the machine-readable entry point for coding agents working in this documentation project.

## Project overview

- Product: {{siteConfig.title}}
- Description: {{siteConfig.tagline}}
- Documentation framework: Kumodocs
- Content format: Markdown and MDX
- Site source: React components and Kumodocs configuration

## Core capabilities

- Generate a documentation site from Markdown and MDX.
- Build navigation from the configured Sidebar tree.
- Customize pages and theme components with React.
- Support versioned documentation and static production builds.

## Quick start

Install dependencies using the package manager and lockfile already present in this repository.

Common commands:

```bash
# Start the development server
pnpm start

# Build the production site
pnpm build

# Serve the production build locally
pnpm serve
```

Use the repository's actual package manager if it is not pnpm.

## Core concepts

- `docs/`: documentation source files.
- `kumodocs.config.*`: site and theme configuration.
- `sidebars.*`: navigation tree configuration.
- `src/pages/`: custom pages, including the generated homepage.
- `src/components/`: project-owned React components.
- `src/css/custom.css`: global theme variable overrides.
- `static/`: static assets copied to the site output.

## Documentation index

The documentation navigation is generated from the configured Sidebar tree. Do not create a second manually maintained document index.

The homepage reads the plugin's generated global Sidebar data.

## Working conventions

1. Inspect the existing implementation before editing.
2. Prefer existing Kumodocs APIs and project conventions.
3. Preserve the configured Sidebar as the source of truth for navigation.
4. Keep homepage-specific presentation in the homepage component and its CSS module.
5. Do not modify generated output directories.
6. Do not add a dependency when the existing framework already provides the capability.
7. Run the narrowest relevant checks first, then the project build.
8. Do not assume documentation routes, package manager, or scripts; inspect the repository configuration.

## Agent compatibility

This guide is intended for Cursor, Claude Code, Codex, and other repository-aware coding agents.
