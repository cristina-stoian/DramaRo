import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  ScrollView,
  useWindowDimensions,
} from "react-native";
import { Action, GlassSurface, Page, Glyph } from "../../ui";
import { Card } from "../../content";
import { series } from "../../catalog";
import { normalize } from "../../domain";
import { s, c } from "../../theme";
export default function Discover() {
  const [query, search] = useState(""),
    [genre, choose] = useState("Toate"),
    { width } = useWindowDimensions();
  const found = series.filter(
    (item) =>
      (genre === "Toate" || item.genre === genre) &&
      normalize([item.title, item.genre, item.description].join(" ")).includes(
        normalize(query),
      ),
  );
  return (
    <Page title="Descoperă">
      <GlassSurface style={[s.row, { paddingHorizontal: 16 }]}>
        <Glyph name="search-outline" />
        <TextInput
          accessibilityLabel="Caută seriale"
          placeholder="Caută un serial sau un gen"
          placeholderTextColor={c.soft}
          value={query}
          onChangeText={search}
          style={[s.body, { flex: 1, minHeight: 52 }]}
        />
        {!!query && (
          <Action
            icon="close"
            label="Șterge căutarea"
            onPress={() => search("")}
          />
        )}
      </GlassSurface>
      <ScrollView
        horizontal
        keyboardShouldPersistTaps="handled"
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ gap: 8 }}
      >
        {["Toate", ...new Set(series.map((item) => item.genre))].map((g) => (
          <Action
            key={g}
            glass
            selected={genre === g}
            text
            icon={genre === g ? "checkmark" : undefined}
            label={g}
            onPress={() => choose(g)}
          />
        ))}
      </ScrollView>
      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 16 }}>
        {found.map((item) => (
          <Card key={item.id} item={item} width={(width - 56) / 2} />
        ))}
      </View>
      {!found.length && (
        <Text style={s.meta}>
          Nu am găsit seriale. Încearcă alt titlu sau alt gen.
        </Text>
      )}
    </Page>
  );
}
