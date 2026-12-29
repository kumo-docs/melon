# AI Agent Guide

This file is the machine-readable entry point for AI coding agents working on the Melon documentation project.

## Project Overview

- **Product:** Melon
- **Description:** A modular Go framework for building web applications and services.
- **Documentation framework:** Kumodocs
- **Content format:** Markdown and MDX
- **Documentation source:** Markdown/MDX files and Kumodocs configuration
- **Framework source:** [kumo-go/melon](https://github.com/kumo-go/melon)
- **Documentation source:** [kumo-docs/melon](https://github.com/kumo-docs/melon)

## Core Principles

- Treat the current Melon source code as the authoritative reference for framework behavior and APIs.
- Document implemented capabilities, not planned features or assumptions.
- Prefer Melon's module-based architecture when explaining application structure and request handling.
- Keep documentation aligned with the actual exported APIs, interfaces, configuration options, and package structure.
- Distinguish current Melon APIs from legacy Beego concepts and APIs.
- Do not present legacy APIs as supported Melon functionality unless their compatibility has been verified in the source code.

## Core Capabilities

Melon is designed around a modular application architecture.

- **Modules:** Build application functionality from independently organized modules.
- **Request processing:** Organize request handling through the framework's module and processing mechanisms.
- **Extensibility:** Extend framework behavior through the interfaces and extension points provided by Melon.
- **Application composition:** Assemble applications from reusable modules.
- **Web development:** Build web applications on top of Melon's module architecture.

Only document additional capabilities when they are present in the current implementation.

## Quick Start

Install dependencies and run commands according to the repository's actual configuration.

For the documentation project, common commands may include:

```bash
# Start the documentation development server
pnpm start

# Build the documentation site
pnpm build

# Serve the production build locally
pnpm serve
```

Inspect the root `package.json` and lockfile before assuming the package manager or available scripts.

For Melon framework examples, use the Go toolchain and the module versions specified by the example or repository:

```bash
# Download Go module dependencies
go mod download

# Run tests
go test ./...

# Build packages
go build ./...
```

Do not assume every documentation example is a standalone Go module. Follow the instructions and dependencies provided by the example itself.

## Core Concepts

- **Module:** The primary unit for organizing and composing application functionality.
- **Application:** The application assembled from modules and framework configuration.
- **Request processing:** The framework-controlled process through which modules participate in handling requests.
- **Extension interfaces:** Public interfaces that allow applications and modules to extend framework behavior.
- **Configuration:** Framework configuration and options used to initialize and operate an application.

Use the terminology and definitions established by the current source code. Do not invent abstractions or describe internal implementation details as public APIs.

## Documentation Conventions

1. Inspect the corresponding Melon implementation before writing or updating API documentation.
2. Use exported source definitions, comments, examples, and tests as the primary evidence for documented behavior.
3. Keep package paths, type names, method signatures, parameters, return values, and examples consistent with the current source.
4. Prefer complete, practical examples that can be understood in the context of the actual framework.
5. Explain the purpose and usage of an API without duplicating large portions of its source comments.
6. Clearly identify legacy Beego APIs when adapting existing Beego documentation.
7. Do not mechanically rename Beego packages or methods to Melon equivalents.
8. Do not invent replacement APIs when Melon does not provide an equivalent.
9. When a capability has no verified Melon equivalent, explain the limitation instead of presenting speculative code.
10. Keep examples focused on Melon's module-based architecture.

## Documentation Structure

- `docs/`: documentation source files.
- `kumodocs.config.*`: documentation site and theme configuration.
- `sidebars.*`: documentation navigation configuration.
- `src/pages/`: custom documentation pages.
- `src/components/`: project-owned React components.
- `src/css/`: global styles and theme overrides.
- `static/`: static assets copied into the production output.

Inspect the actual repository structure before creating files or assuming paths.

## Navigation and Site Structure

- The configured Sidebar tree is the source of truth for documentation navigation.
- Do not create a second manually maintained documentation index.
- Keep page locations and navigation entries consistent.
- Follow the existing directory and page naming conventions.
- Update navigation configuration when adding, removing, or moving documentation pages.
- Do not reference pages that do not exist.

## Working Conventions

1. Inspect the current repository, branch, relevant files, and implementation before editing.
2. Read the actual Melon source before documenting framework APIs.
3. Prefer existing Melon and Kumodocs capabilities over introducing new abstractions or dependencies.
4. Preserve the established documentation structure and writing conventions.
5. Make related documentation changes in coherent batches rather than performing unnecessary one-file-at-a-time operations.
6. Preserve valid Markdown, MDX, code fences, links, anchors, and frontmatter conventions.
7. Do not modify generated output directories or dependency directories.
8. Do not introduce APIs, package paths, configuration fields, or behavior that cannot be verified.
9. Do not leave stale Beego terminology or references in documentation that is intended to describe Melon.
10. Run relevant checks and the production documentation build when the changes are complete.

## Migration from Beego

Existing Beego documentation may be used as a reference for concepts and subject coverage, but it is not an API specification for Melon.

When adapting a Beego document:

1. Identify the original concepts and user-facing requirements.
2. Locate the corresponding implementation in the Melon repository.
3. Determine which capabilities are supported, changed, or absent.
4. Rewrite the explanation around Melon's actual architecture.
5. Replace examples only with verified Melon APIs.
6. Retain legacy information only when it is explicitly useful for migration or compatibility reference.
7. Remove obsolete Beego-specific instructions that do not apply to Melon.

The goal is native Melon documentation, not a renamed copy of Beego documentation.

## Agent Compatibility

This guide is intended for Cursor, Claude Code, Codex, and other repository-aware AI coding agents.

Agents must prioritize repository evidence over assumptions, keep documentation synchronized with the implementation, and make changes directly within the project's established conventions.
