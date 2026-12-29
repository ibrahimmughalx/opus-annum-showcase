# Opus Annum: public showcase

> A calm, local-first yearly planner, and the small open-source starter library behind its ideas.

This repository is a **public showcase**. It explains the vision, the high-level architecture and the roadmap, and it ships one small, standalone, MIT-licensed library: [`local-first-planner-core`](./src). The production planner itself is a private, proprietary product and is **not** part of this repository (see [NOTICE.md](./NOTICE.md)).

## Vision

Most planners either bury you in features or lock your plans inside someone else's cloud. Opus Annum is built on a different idea:

- **One year, one view.** Plan a whole year, drill into a month, keep a vision board, and track one clear goal per planner.
- **Progress you can feel.** A goal is a journey with checkpoints, not a percentage in a table.
- **Yours first.** Your data lives on your device by default, works offline, and exports to a plain JSON file you control.
- **Calm by design.** No streaks that shame you, no notification spam, no dark patterns.
- **Optional sync, never required.** An account is for people who want the same planner on every device, not a toll gate in front of your own data.

## What is in this repository

| Path | What it is | Licence |
|---|---|---|
| [`src/`](./src) | `local-first-planner-core`: versioned state store, migrations, JSON export/import, progress maths, calendar grids. No dependencies. | MIT |
| [`test/`](./test) | Automated tests for the library (`npm test`). | MIT |
| [`examples/`](./examples) | A tiny demo page that uses the library. | MIT |
| [`docs/ARCHITECTURE.md`](./docs/ARCHITECTURE.md) | High-level architecture of the approach. | MIT |
| [`docs/ROADMAP.md`](./docs/ROADMAP.md) | Where this is heading, including what may be opened up next. | MIT |

What is **not** here, on purpose: the production planner's source, its visual design assets, its licensing and account logic, any real data, and any credentials.

## Quick start

Requires Node.js 20 or newer. There is nothing to install.

```bash
npm test                      # run the test suite
python -m http.server 8080    # then open http://localhost:8080/examples/
```

```js
import { createStore, progress, monthGrid } from './src/index.js';

const store = createStore({
  key: 'my-planner',
  version: 1,
  defaults: { goals: [] },
});

store.update((data) => {
  data.goals.push({ title: 'Read 12 books', start: 0, target: 12, current: 3 });
  return data;
});

const goal = store.get().goals[0];
console.log(progress(goal));          // 0.25
console.log(monthGrid(2027, 0)[0]);   // first week of January 2027
console.log(store.exportJSON());      // a plain-JSON backup the user owns
```

## Design principles

1. **Local-first.** The app must be fully useful with no network and no account.
2. **Boring, durable data.** One versioned JSON document. Every schema change ships with a migration, so old backups keep working.
3. **Fail safe.** Corrupt or incompatible saved data falls back to a clean state instead of crashing; imports are validated before anything is replaced.
4. **No hidden dependencies.** The core library has zero runtime dependencies.
5. **Privacy by default.** No analytics on user content, no secrets in client code, per-user access rules on anything stored remotely.
6. **Accessible and calm.** Keyboard-friendly, readable contrast, respects reduced-motion preferences.

## Architecture at a glance

```
 UI (framework-free)  ->  Store (versioned JSON, observable)  ->  Storage adapter
                                   |                                (localStorage, memory, file)
                                   v
                         Optional sync adapter  ->  remote storage with per-user access rules
```

Read the details in [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md).

## Roadmap (draft)

- **Now:** core store, migrations, export/import, progress and calendar helpers, tests. *(this repository)*
- **Next:** accessibility helpers for calendar grids, a documented sync-adapter interface, more examples.
- **Later:** evaluate which further standalone pieces of the planner can be open-sourced, and publish them as separate, clearly licensed packages.

The full list lives in [docs/ROADMAP.md](./docs/ROADMAP.md). It is a plan, not a promise: items can change.

## How this project is built

Development is assisted by AI coding tools, including Claude. Every change still goes through human review and automated tests before it ships.

## Licence and notices

The code and documentation in this repository are released under the [MIT License](./LICENSE). The Opus Annum name, logo, visual design and the proprietary product are **not** covered by that licence: read [NOTICE.md](./NOTICE.md) for the exact boundary.

## Contributing

Issues and pull requests for the library are welcome. Please do not include personal data, real planner contents or credentials in an issue, a pull request or a test fixture. See [SECURITY.md](./SECURITY.md).
