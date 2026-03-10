# shared-ts Implementation Plan — Testing and CI

## 1. Testing Strategy

| Test Type | Tool | Purpose |
|-----------|------|---------|
| **Type-level** | `tsc --noEmit` | Ensures all types compile, no `any` leakage |
| **Structural** | Vitest | Verify exports exist and have expected shape |
| **Optional** | Zod | Runtime validation tests if zod schemas added later |

### Type-Level Tests

Run `pnpm lint` (which runs `tsc --noEmit`). This validates:

- All modules compile
- No implicit `any`
- Cross-module imports resolve
- Declaration files are valid

### Structural Tests (Vitest)

Create `src/index.test.ts`:

```typescript
import { describe, it, expect } from 'vitest';
import * as shared from './index.js';

describe('@doki-stack/shared exports', () => {
  it('exports error types', () => {
    expect(shared).toHaveProperty('ErrorEnvelope');
    expect(shared).toHaveProperty('ErrorCode');
  });

  it('exports api types', () => {
    expect(shared).toHaveProperty('ApiResponse');
    expect(shared).toHaveProperty('PaginatedResponse');
  });

  it('exports user types', () => {
    expect(shared).toHaveProperty('User');
    expect(shared).toHaveProperty('UserRole');
    expect(shared).toHaveProperty('OrgMembership');
  });

  it('exports task types', () => {
    expect(shared).toHaveProperty('Task');
    expect(shared).toHaveProperty('TaskStatus');
    expect(shared).toHaveProperty('TaskDetail');
    expect(shared).toHaveProperty('TaskCreate');
  });

  it('exports plan types', () => {
    expect(shared).toHaveProperty('Plan');
    expect(shared).toHaveProperty('PlanDiff');
    expect(shared).toHaveProperty('ResourceChange');
    expect(shared).toHaveProperty('PlanStep');
    expect(shared).toHaveProperty('PlanStatus');
    expect(shared).toHaveProperty('PlanType');
  });

  it('exports approval types', () => {
    expect(shared).toHaveProperty('Approval');
    expect(shared).toHaveProperty('ApprovalStatus');
  });

  it('exports audit types', () => {
    expect(shared).toHaveProperty('AuditLog');
    expect(shared).toHaveProperty('AuditLogEntry');
    expect(shared).toHaveProperty('AuditAction');
    expect(shared).toHaveProperty('ActorType');
  });

  it('exports SSE event types', () => {
    expect(shared).toHaveProperty('SSEEvent');
    expect(shared).toHaveProperty('SSEEventType');
    expect(shared).toHaveProperty('AgentMessageEvent');
    expect(shared).toHaveProperty('ParameterRequestEvent');
    expect(shared).toHaveProperty('ParameterField');
    expect(shared).toHaveProperty('PlanCreatedEvent');
    expect(shared).toHaveProperty('StepUpdateEvent');
    expect(shared).toHaveProperty('ApprovalRequiredEvent');
    expect(shared).toHaveProperty('EscalationRequiredEvent');
    expect(shared).toHaveProperty('RollbackApprovalRequiredEvent');
    expect(shared).toHaveProperty('DoneEvent');
    expect(shared).toHaveProperty('RiskLevel');
  });

  it('exports MCP types', () => {
    expect(shared).toHaveProperty('McpTool');
    expect(shared).toHaveProperty('McpToolResult');
    expect(shared).toHaveProperty('McpServer');
  });
});
```

**Note:** Vitest needs to be configured for TypeScript. Add `vitest.config.ts`:

```typescript
import { defineConfig } from 'vitest/config';
import { resolve } from 'path';

export default defineConfig({
  test: {
    globals: true,
  },
  resolve: {
    alias: {
      '@': resolve(__dirname, './src'),
    },
  },
});
```

## 2. CI Workflow

Create `.github/workflows/ci.yml`:

```yaml
name: CI

on:
  push:
    branches: [main, develop]
  pull_request:
    branches: [main, develop]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4

      - uses: pnpm/action-setup@v4
        with:
          version: 9

      - uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'pnpm'

      - name: Install dependencies
        run: pnpm install --frozen-lockfile

      - name: Type check
        run: pnpm lint

      - name: Build
        run: pnpm build

      - name: Test
        run: pnpm test
```

## 3. Release Strategy

| Aspect | Approach |
|--------|----------|
| **Versioning** | SemVer (Major.Minor.Patch) |
| **Publish target** | GitHub Packages (`@doki-stack` scope) or npm |
| **Trigger** | Manual or on tag (e.g., `shared-ts@0.1.1`) |
| **Pre-release** | Use `0.x.y` until API stable |

### GitHub Packages Publish

Add to `package.json`:

```json
{
  "publishConfig": {
    "registry": "https://npm.pkg.github.com/doki-stack"
  }
}
```

Publish:

```bash
pnpm build
pnpm publish --no-git-checks
```

## 4. Quality Gates

| Gate | Enforcement |
|------|-------------|
| TypeScript strict mode | `tsconfig.json` `strict: true` |
| No `any` | `noImplicitAny` (default in strict) |
| All exports documented | JSDoc on public types (optional but recommended) |
| No runtime deps | `dependencies` must be empty |
| Build succeeds | CI fails if `pnpm build` fails |
| Tests pass | CI fails if `pnpm test` fails |

## 5. Scripts Summary

| Script | Command | Purpose |
|--------|---------|---------|
| `build` | `tsup` | Compile and emit dist |
| `lint` | `tsc --noEmit` | Type-check only |
| `test` | `vitest run` | Run structural tests |
| `clean` | `rm -rf dist` | Remove build output |

## 6. Optional: Makefile

For consistency with other Doki Stack packages:

```makefile
.PHONY: build lint test clean

build:
	pnpm build

lint:
	pnpm lint

test:
	pnpm test

clean:
	pnpm clean
```

## 7. Vitest Configuration (Full)

If tests need to run against built output (e.g., to verify dist), use:

```typescript
// vitest.config.ts
import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    globals: true,
    environment: 'node',
  },
});
```

Tests import from `./index.js` (or `./index.ts` for source). With `tsup`, the build outputs ESM; Vitest resolves `.ts` files directly during test runs.
