# Changelog

## 2026-12-12

### Added

- Persistent light/dark theme toggle that follows the system preference until a theme is selected.
- Skip-to-main-content link and accessible primary navigation state.
- Visible focus rings for contact fields and reduced-motion-aware section scrolling.
- AI/ML Developer, RAG Developer, and Mobile App Builder roles to the hero subtitle rotation.

### Changed

- Switched the portfolio to a light-first neutral palette with an ember accent and a matching dark theme in [globals.css](./src/app/globals.css).
- Simplified typography to Manrope and JetBrains Mono in [layout.tsx](./src/app/layout.tsx).
- Initialized the saved or system theme before hydration and prevented a theme flash on reload.
- Removed the “Open to Opportunities” hero badge.
- Removed the terminal-style `about.sh` card and changed About to a readable single-column layout.
- Made typewriter role changes asynchronous to avoid cascading React state updates.

### Validation

- `npm run build` passes.
- `npx eslint src/app/page.tsx` passes.
- Workspace diagnostics report no errors.
