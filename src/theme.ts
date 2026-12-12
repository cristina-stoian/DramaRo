import { Platform, StyleSheet } from "react-native";
export const c = {
  brand: "#59051C",
  active: "#750624",
  highlight: "#820B2B",
  ink: "#F5F1EB",
  bg: "#111113",
  panel: "#232326",
  raised: "#29292D",
  soft: "#B5B1B0",
  muted: "#89898D",
  border: "#343438",
  glassBackground: "#F5F1EB14",
  glassElevated: "#F5F1EB1F",
  glassBorder: "#F5F1EB2E",
  glassHighlight: "#F5F1EB3D",
  glassBurgundy: "#59051CA6",
  overlayDark: "#111113A6",
};
export const motion = {
  instant: 80,
  fast: 150,
  normal: 250,
  navigation: 350,
  cinematic: 400,
  slow: 500,
  launch: 900,
};
export const space = [4, 8, 12, 16, 20, 24, 32, 40, 48, 64],
  radius = { small: 8, medium: 12, card: 16, large: 24, glass: 28, pill: 999 };
export const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: c.bg },
  row: { flexDirection: "row", alignItems: "center", gap: 12 },
  pad: { padding: 20, gap: 16 },
  display: {
    color: c.ink,
    fontSize: 38,
    fontFamily: Platform.OS === "ios" ? "Georgia" : "serif",
  },
  title: { color: c.ink, fontWeight: "700", fontSize: 28 },
  section: { color: c.ink, fontWeight: "600", fontSize: 21 },
  body: { color: c.ink, fontSize: 16 },
  bold: { color: c.ink, fontWeight: "600", fontSize: 16 },
  meta: { color: c.soft, fontSize: 14 },
  panel: { padding: 16, borderRadius: 16, backgroundColor: c.panel, gap: 12 },
  center: { alignItems: "center", justifyContent: "center" },
  fill: StyleSheet.absoluteFill,
});
