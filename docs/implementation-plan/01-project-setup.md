# shared-ts Implementation Plan — Project Setup

## 1. package.json

```json
{
  "name": "@doki-stack/shared",
  "version": "0.1.0",
  "description": "TypeScript types-only library for Doki Stack platform",
  "type": "module",
  "main": "./dist/index.js",
  "types": "./dist/index.d.ts",
  "exports": {
    ".": {
      "import": "./dist/index.js",
      "types": "./dist/index.d.ts"
    }
  },
  "files": [
    "dist"
  ],
  "scripts": {
    "build": "tsup",
    "lint": "tsc --noEmit",
    "test": "vitest run",
    "clean": "rm -rf dist"
  },
  "devDependencies": {
    "typescript": "^5.6.0",
    "tsup": "^8.3.0",
    "vitest": "^2.1.0"
  },
  "engines": {
    "node": ">=20"
  },
  "license": "Apache-2.0",
  "repository": {
    "type": "git",
    "url": "https://github.com/doki-stack/doki-stack.git",
    "directory": "packages/shared-ts"
  }
}
```

**Notes:**

- **NO runtime dependencies** — types-only package
- `main` and `types` point to built output
- `exports` uses conditional exports for ESM
- `files` includes only `dist` for minimal publish size

## 2. tsconfig.json

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "NodeNext",
    "moduleResolution": "NodeNext",
    "lib": ["ES2022"],
    "strict": true,
    "noEmit": true,
    "declaration": true,
    "declarationMap": true,
    "skipLibCheck": true,
    "esModuleInterop": true,
    "forceConsistentCasingInFileNames": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "outDir": "./dist",
    "rootDir": "./src"
  },
  "include": ["src/**/*.ts"],
  "exclude": ["node_modules", "dist"]
}
```

**Notes:**

- `strict: true` — full type safety
- `declaration: true` — emit `.d.ts` files
- `declarationMap: true` — source maps for declarations
- `noEmit: true` — tsup handles emit; tsc used for type-check only

## 3. tsup.config.ts

```typescript
import { defineConfig } from 'tsup';

export default defineConfig({
  entry: ['src/index.ts'],
  format: ['esm'],
  dts: true,
  clean: true,
  sourcemap: true,
  splitting: false,
  treeshake: true,
});
```

**Notes:**

- Single entry `src/index.ts` — barrel export
- ESM only — matches `"type": "module"`
- `dts: true` — generates declaration files
- `clean: true` — clears dist before build

## 4. Versioning

- **SemVer** — Major.Minor.Patch
- **Publish** — `pnpm publish` (or via CI to GitHub Packages)
- **Pre-release** — Use `0.x.y` until stable

## 5. Installation (Consumer)

```bash
pnpm add @doki-stack/shared
```

For workspace consumers in the monorepo:

```json
{
  "dependencies": {
    "@doki-stack/shared": "workspace:*"
  }
}
```

## 6. Build Output

After `pnpm build`:

```
dist/
├── index.js
├── index.d.ts
├── index.js.map
└── (no separate files — single bundle)
```

## 7. Monorepo Integration

If using Turborepo, add to `turbo.json`:

```json
{
  "pipeline": {
    "build": {
      "dependsOn": ["^build"],
      "outputs": ["dist/**"]
    },
    "lint": {},
    "test": {}
  }
}
```

`shared-ts` has no build dependencies (`^build` is empty for this package).
