# Roadmap (draft)

This is a direction, not a commitment. Priorities can change as the project learns.

## 0.1: Foundations (this repository today)
- [x] Versioned store with migrations
- [x] JSON export and import with validation
- [x] Progress maths (goals that go up or down, checkpoints)
- [x] Calendar month grid with configurable week start
- [x] Test suite and a minimal example page

## 0.2: Quality and accessibility
- [ ] Keyboard navigation helpers for calendar grids
- [ ] Reduced-motion and contrast guidance
- [ ] More example pages
- [ ] Continuous integration running the tests

## 0.3: Optional sync
- [ ] A documented sync-adapter interface (push, pull, conflict choice)
- [ ] A reference in-memory adapter for tests
- [ ] Guidance on per-user access rules for any remote storage

## 0.4: Reusable pieces
- [ ] Review which standalone parts of the planner can be open-sourced as separate packages
- [ ] Publish each with its own clear licence and tests

## Always
- Keep the core dependency-free.
- Keep user data portable.
- Keep private data, credentials and proprietary assets out of this repository.
