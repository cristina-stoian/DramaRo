import { Text, Pressable, View } from "react-native";
import { series, type Series } from "./catalog";
import { useLibrary } from "./store";
import { Art, Bookmark, details, play } from "./content";
import { Action } from "./ui";
import { s, c } from "./theme";
export function LibraryItem({
  item,
  saved = false,
}: {
  item: Series;
  saved?: boolean;
}) {
  const { progress, update } = useLibrary(),
    p = progress[item.id],
    index = Math.max(
      0,
      item.episodes.findIndex((e) => e.id === p?.episode),
    );
  const complete = p?.time === 0 && p.completed.includes(p.episode);
  return (
    <View style={[s.row, { alignItems: "flex-start" }]}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={item.title}
        onPress={() => details(item)}
        style={{ width: 88, height: 132, borderRadius: 12, overflow: "hidden" }}
      >
        <Art item={item} />
      </Pressable>
      <View style={{ flex: 1, gap: 8 }}>
        <Text style={s.bold}>{item.title}</Text>
        {p && (
          <>
            <Text style={s.meta}>
              Episodul {index + 1} ·{" "}
              {complete
                ? "Vizionat"
                : Math.floor(p.time) + " / " + Math.round(p.duration) + " s"}
            </Text>
            <View style={{ backgroundColor: c.border, height: 4 }}>
              <View
                style={{
                  backgroundColor: c.ink,
                  height: 4,
                  width: complete
                    ? "100%"
                    : `${(100 * p.time) / (p.duration || 1)}%`,
                }}
              />
            </View>
          </>
        )}
        <View style={s.row}>
          <Action
            style={{ flex: 1 }}
            glass
            label={complete ? "Revezi" : p ? "Continuă" : "Începe"}
            onPress={() => play(item, index)}
          />
          {saved ? (
            <Bookmark item={item} />
          ) : (
            <Action
              icon="close"
              label="Șterge din istoric"
              onPress={() =>
                update((old) => {
                  const progress = { ...old.progress };
                  delete progress[item.id];
                  return { ...old, progress };
                })
              }
            />
          )}
        </View>
      </View>
    </View>
  );
}
export function History({
  compact = false,
  full = false,
}: {
  compact?: boolean;
  full?: boolean;
}) {
  const { progress } = useLibrary();
  const items = series
    .filter((x) => {
      const p = progress[x.id];
      return p && (full || p.time > 0 || !p.completed.includes(p.episode));
    })
    .sort((a, b) => progress[b.id].updated - progress[a.id].updated);
  if (!items.length && compact) return null;
  return (
    <>
      {!full && <Text style={s.section}>Continuă vizionarea</Text>}
      {!items.length && (
        <Text style={s.meta}>Nu ai episoade în curs de vizionare.</Text>
      )}
      {items.slice(0, compact ? 1 : items.length).map((item) => (
        <LibraryItem key={item.id} item={item} />
      ))}
    </>
  );
}
