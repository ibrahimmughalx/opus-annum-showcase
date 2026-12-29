# Architecture (high level)

This document describes the approach, not the proprietary implementation.

## Goals

1. Fully usable offline, with no account.
2. User data stays portable: one JSON document the user can export at any time.
3. Old backups keep working forever (migrations).
4. Remote sync is an optional layer that can be removed without touching the rest.

## Layers

```
┌──────────────────────────────────────────────┐
│ UI                                           │  framework-free, keyboard and screen-reader friendly
├──────────────────────────────────────────────┤
│ Store                                        │  one versioned document, observable, pure updates
│  - version  (schema version, migrations)     │
│  - revision (increments on every change)     │
├──────────────────────────────────────────────┤
│ Storage adapter                              │  localStorage, in-memory (tests), file export/import
├──────────────────────────────────────────────┤
│ Optional sync adapter                        │  push/pull by revision, with conflict handling
└──────────────────────────────────────────────┘
```

### Store
- Holds a single JSON document plus `version` and `revision`.
- `update(fn)` receives a copy and returns the next state, so callers cannot mutate shared state by accident.
- Saved data is migrated on load, one version step at a time. Unknown newer versions are refused rather than guessed at.
- Unreadable saved data falls back to defaults instead of crashing.

### Export and import
- Export is plain, human-readable JSON with a format marker.
- Import validates the marker and version before replacing anything, then runs migrations.

### Progress and calendar helpers
- Pure functions with no side effects and no dependencies, easy to test and reuse.
- Calendar maths uses plain ISO dates and UTC arithmetic, so daylight-saving changes can never shift a day.

## Optional sync (design only)

- The client compares revisions. If only one side changed, it simply pushes or pulls.
- If both sides changed, the user is asked which version to keep. Nothing is merged silently.
- Remote storage enforces per-user access rules at the database level (row-level security), so the client never needs privileged credentials.
- Only public, non-secret identifiers ever ship in client code.

## Quality

- Automated tests cover the store, migrations, export/import, progress and calendar maths (`npm test`).
- Every schema change must add a migration and a test that loads old data.

## Non-goals

- Becoming a framework. The library is deliberately small.
- Collecting analytics about what users write in their planners.
