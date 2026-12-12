import {
  Image,
  Text,
  View,
  Pressable,
  Animated,
  useWindowDimensions,
} from "react-native";
import { useState } from "react";
import { router } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import { type Series } from "./catalog";
import { toggleFavorite, target } from "./domain";
import { Action, Glyph } from "./ui";
import { useLibrary } from "./store";
import { s, c } from "./theme";
const posters: Record<string, number> = {
  sotia: require("../assets/posters/sotia.png"),
  mostenire: require("../assets/posters/mostenire.png"),
  razbunare: require("../assets/posters/razbunare.png"),
  sefa: require("../assets/posters/sefa.png"),
};
export function details(item: Series) {
  router.push({ pathname: "/details", params: { id: item.id } });
}
export function play(item: Series, index: number) {
  const result = target(item.episodes, index);
  if (result === "locked") return router.push("/premium");
  if (result !== "missing")
    router.push({
      pathname: "/player",
      params: { id: item.id, episode: result.id },
    });
}
export function Art({ item, hero = false }: { item: Series; hero?: boolean }) {
  const [failed, fail] = useState(false),
    uri = (hero && item.heroImageUrl) || item.posterUrl,
    source = uri ? { uri } : posters[item.id];
  return failed || !source ? (
    <View style={[s.fill, s.center, { backgroundColor: c.brand }]}>
      <Glyph name="film-outline" size={40} />
    </View>
  ) : (
    <Image
      accessible={false}
      style={{ width: "100%", height: "100%" }}
      source={source}
      onError={() => fail(true)}
    />
  );
}
export function Bookmark({ item }: { item: Series }) {
  const { saved, update } = useLibrary(),
    active = saved.includes(item.id);
  return (
    <Action
      glass
      selected={active}
      label={active ? "Elimină din lista mea" : "Adaugă în lista mea"}
      icon={active ? "bookmark" : "bookmark-outline"}
      onPress={() =>
        update((old) => ({
          ...old,
          saved: toggleFavorite(old.saved, item.id),
        }))
      }
    />
  );
}
export function Card({ item, width }: { item: Series; width: number }) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={() => details(item)}
      style={{ width, gap: 6 }}
    >
      <View
        style={{
          aspectRatio: 2 / 3,
          width,
          borderRadius: 16,
          overflow: "hidden",
        }}
      >
        <Art item={item} />
      </View>
      <Text style={s.bold}>{item.title}</Text>
      <Text style={s.meta}>{item.episodes.length} episoade</Text>
    </Pressable>
  );
}
export function HeroBanner({
  item,
  detail = false,
  y,
}: {
  item: Series;
  detail?: boolean;
  y?: Animated.Value;
}) {
  const { height, width } = useWindowDimensions(),
    { progress, reduce } = useLibrary(),
    p = progress[item.id];
  const index = Math.max(
    0,
    item.episodes.findIndex((e) => e.id === p?.episode),
  );
  return (
    <View
      style={{
        width,
        minHeight: Math.max(height * 0.68, 500),
        paddingTop: 230,
        justifyContent: "flex-end",
        overflow: "hidden",
      }}
    >
      <Animated.View
        style={[
          s.fill,
          {
            transform: [
              {
                translateY:
                  y && !reduce
                    ? y.interpolate({
                        inputRange: [0, 500],
                        outputRange: [0, 75],
                        extrapolate: "clamp",
                      })
                    : 0,
              },
            ],
          },
        ]}
      >
        <Art item={item} hero />
      </Animated.View>
      <LinearGradient
        colors={[c.overlayDark, "transparent", "#111113DC", c.bg]}
        locations={[0, 0.25, 0.64, 1]}
        style={s.fill}
      />
      <View style={[s.pad, { gap: 12 }]}>
        <Pressable
          disabled={detail}
          accessibilityRole={detail ? "header" : "button"}
          onPress={() => details(item)}
          style={{ gap: 8 }}
        >
          <Text style={s.bold}>
            {item.genre} · {item.episodes.length} episoade
            {detail ? "  ·  8 s / episod demo" : ""}
          </Text>
          <Text style={s.display}>{item.title}</Text>
          <Text style={s.body}>{item.description}</Text>
        </Pressable>
        <View style={s.row}>
          <Action
            style={{ flex: 1 }}
            primary
            icon="play"
            text
            label={
              !detail
                ? "Vizionează acum"
                : p
                  ? "Continuă vizionarea"
                  : "Începe vizionarea"
            }
            onPress={() => play(item, index)}
          />
          <Bookmark item={item} />
        </View>
      </View>
    </View>
  );
}
export function Episodes({
  item,
  current,
  select,
}: {
  item: Series;
  current?: string;
  select: (index: number) => void;
}) {
  const p = useLibrary().progress[item.id];
  return (
    <>
      {item.episodes.map((ep, index) => {
        const done = p?.completed.includes(ep.id),
          active = (current ?? p?.episode) === ep.id;
        return (
          <Pressable
            accessibilityRole="button"
            accessibilityState={{ selected: active }}
            key={ep.id}
            onPress={() => select(index)}
            style={[s.panel, s.row, active && { backgroundColor: c.brand }]}
          >
            <Text style={s.bold}>{ep.number}</Text>
            <View style={{ flex: 1, gap: 4 }}>
              <Text style={s.bold}>{ep.title}</Text>
              <Text style={s.meta}>
                {ep.premium ? "Premium" : "Gratuit"}
                {active ? " · Curent" : ""}
                {done ? " · Vizionat" : ""}
              </Text>
            </View>
            <Glyph
              name={
                ep.premium
                  ? "lock-closed-outline"
                  : done
                    ? "checkmark-circle-outline"
                    : "play"
              }
            />
          </Pressable>
        );
      })}
    </>
  );
}
