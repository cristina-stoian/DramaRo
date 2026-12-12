# Runtime

Expo SDK 58 uses expo-router/entry. The original root App.tsx and index.ts remain outside the active route tree. src/app/_layout.tsx owns the library provider, intro and stack. The (tabs) group retains each tab. Details, player, settings, history and premium use stack routes.

## Modules

- src/catalog.ts retains four local series and six episodes per title. All reference assets/demo.mp4. Remote image and video fields are optional.
- src/domain.ts owns access decisions, search normalization, bookmark toggling, progress and subscription types. src/services.ts outlines future catalog, publishing and media contracts. A future backend must authorize playback and verify purchases server-side.
- src/store.tsx reads a versioned SQLite key at startup. The small JSON document stores favorites, latest position and completed IDs by series, autoplay and speed. It is local to this installation. A write failure displays a warning. Playback checkpoints about once per second during playback and on explicit pauses. Abrupt termination may lose the latest fraction of a clip.
- src/Playback.tsx owns a single expo-video hook per mounted episode. A keyed remount releases the prior player. Route focus and app state pause playback. The same access decision guards route entry, selectors and episode changes.
- src/Brand.tsx, ui.tsx, content.tsx, History.tsx and theme.ts provide reusable components and styling.

## Packages

Expo Router, linking, constants, safe-area context and screens support navigation and device layout. React DOM matches React for Router peer resolution. Expo glass effect, blur, linear gradient, haptics, font, vector icons and react-native-svg supply the interface. Expo SQLite persists visitor data. Expo splash screen configures launch assets. Expo Video remains the playback engine. ESLint, eslint-config-expo and Prettier are development tools.

No external account, storage endpoint, analytics or payment SDK is configured. For a larger catalog replace synchronous snapshots with incremental storage, isolate progress subscriptions, virtualize rows and fetch signed media URLs on demand.

