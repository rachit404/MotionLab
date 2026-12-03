# Contributing to MotionLab

Thanks for helping improve MotionLab. Keep changes focused, accessible, and consistent with the existing dark-first developer-tool interface.

## Development

1. Install dependencies with `npm install`.
2. Start the app with `npm run dev`.
3. Run `npm run typecheck` and `npm run lint` before opening a pull request.

## Pull requests

- Describe the user-facing behavior and include screenshots for visual changes.
- Add or update animation metadata in `lib/animations.ts`; keep rendering and UI concerns in components.
- Respect reduced-motion preferences and keyboard navigation.
- Do not commit credentials, generated build artifacts, or unrelated formatting changes.
