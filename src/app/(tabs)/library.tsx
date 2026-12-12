import { Text } from "react-native";
import { router } from "expo-router";
import { Page, Action } from "../../ui";
import { History, LibraryItem } from "../../History";
import { series } from "../../catalog";
import { useLibrary } from "../../store";
import { s } from "../../theme";
export default function Library() {
  const { saved } = useLibrary(),
    items = series.filter((x) => saved.includes(x.id));
  return (
    <Page title="Lista mea">
      <Text style={s.section}>Seriale salvate</Text>
      {items.map((item) => (
        <LibraryItem key={item.id} item={item} saved />
      ))}
      {!items.length && (
        <>
          <Text style={s.meta}>Încă nu ai salvat niciun serial.</Text>
          <Action
            label="Descoperă povești"
            primary
            onPress={() => router.navigate("/discover")}
          />
        </>
      )}
      <History />
    </Page>
  );
}
