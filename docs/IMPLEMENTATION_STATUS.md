# Implementation status

## Verified

The original baseline failed TypeScript on VideoView allowsFullscreen. The new Router entry passes TypeScript and Expo lint. Expo dependency validation passed. Five Node tests cover Romanian search, episode access, seek bounds, completion and bookmark serialization. Both native Metro exports passed.

Expo Go on a simulated iPhone 18 Pro with iOS 27.2 showed Home, Discover, the local test video, episode advancement, the premium preview after autoplay and history at episode three. Routes were also opened using simulator URLs. The Expo Go overlay overlapped search in the first preview, so development builds in Expo Go reserve extra inset. The updated inset and history completion label need visual confirmation.

## Implemented, awaiting manual checks

Details, list edits, restart persistence, gestures, dismissal, settings, large text, screen reader, transparency, motion, offline failure states and native icon/splash require hands-on checks. No physical device or Android runtime testing or frame-rate measurement was performed.

## Partial and deferred

- No approved icon attachment or production posters were available. Provisional vector art is included. Each episode plays the same eight-second test card. There are no subtitle tracks or public share URLs.
- Route fades and entry scaling stand in for shared transitions. No dedicated shimmer, verified purchase animation or separate next-video preload. Local artwork and the shared bundled clip require no network fetch. Romanian copy remains in components pending translation extraction.
- Server integration, authentication, payment, remote entitlement verification and analytics remain out of scope. The price is illustrative. Web export failed because react-native-web is absent. The intended targets are iOS and Android.
- npm reported six moderate advisories during installation. Review the dependency tree before distribution. No forced updates were applied.

## Local validation

Run in ~/dramaro with Node 26 and installed dependencies.

```sh
npx tsc --noEmit
npx expo lint
node --test domain.test.mjs
npx expo install --check
npx expo export --platform ios --output-dir .expo/ios-check
npx expo export --platform android --output-dir .expo/android-check
npx expo start --localhost --port 8083
```

Press i for the simulator. Use LAN mode for a physical phone on the same network.

## iPhone checklist

- [ ] Cold launch, scroll Home, swipe features and confirm search is reachable.
- [ ] Search sotia and mostenitoarea, combine with a mismatched genre, clear both filters and check tab state.
- [ ] Save a series, play part of an episode, quit and relaunch. Check bookmark, resume position and preferences. Remove bookmark independently of history.
- [ ] Test play, pause, controls timeout, double taps, swipes and sheet dismissal. Background the app and check for silent audio.
- [ ] Disable autoplay, finish episode two and check for a stop. Enable it and finish episode three. Try episode four from every path. Dismiss the preview and replay free content.
- [ ] Check VoiceOver order, large text, Reduce Motion and Reduce Transparency. Review contrast over each poster and watch for clipped controls.
- [ ] Repeat on iPhone 14 Pro with real vertical footage and profile memory, transitions and playback stalls.

Next milestone is approval of final artwork and a device playback pass with distinct episodes, captions and interrupted sessions.

