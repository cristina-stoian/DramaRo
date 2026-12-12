# DramaRO visual system

Use src/theme.ts for semantic colors, type styles, spacing, radii and durations. Graphite is the canvas. Charcoal separates grouped controls. Burgundy identifies primary actions and selection. Pair it with off-white text and reinforce selection with icon changes, checkmarks or weight. Use native system type for controls and Georgia on iOS or serif on Android at 38 points for editorial titles. Leave text scaling enabled.

Keep 20 points at screen edges. Cards use 2:3 artwork and a 16 point corner. Primary actions are at least 54 points high. Compact actions have a 46 point minimum. Bottom tabs allow for device insets. At large accessibility sizes the tab bar retains icons and spoken labels.

GlassSurface checks native API and Liquid Glass availability, falls back to dark iOS blur, and uses charcoal for Reduce Transparency or Android. Keep posters free of blur. Motion uses native-driver transforms and opacity. Reduce Motion suppresses parallax, press scaling and route slides. Launch uses a short fade with optional scale.

BrandMark draws the theatrical mask as a path. The provisional D uses a negative-space play cutout. Edit assets/branding/mark.svg and icon.svg together and regenerate matching PNGs. The OS masks the app tile. Validate the silhouette against the approved reference before release. Local poster illustrations are placeholders.

