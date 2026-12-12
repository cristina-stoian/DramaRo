import { Text } from "react-native";
import { Page, Action } from "../ui";
import { useLibrary } from "../store";
import { s } from "../theme";
export default function Settings() {
  const { prefs, update } = useLibrary();
  return (
    <Page stack title="Preferințe de redare">
      <Action
        glass
        selected={prefs.autoplay}
        label={
          "Redare automată · " + (prefs.autoplay ? "Activată" : "Dezactivată")
        }
        onPress={() =>
          update((old) => ({
            ...old,
            prefs: { ...old.prefs, autoplay: !old.prefs.autoplay },
          }))
        }
      />
      <Text style={s.section}>Viteza de redare</Text>
      {[0.75, 1, 1.25, 1.5, 2].map((speed) => (
        <Action
          key={speed}
          glass
          selected={speed === prefs.speed}
          icon={speed === prefs.speed ? "checkmark" : undefined}
          text
          label={String(speed).replace(".", ",") + "×"}
          onPress={() =>
            update((old) => ({ ...old, prefs: { ...old.prefs, speed } }))
          }
        />
      ))}
    </Page>
  );
}
