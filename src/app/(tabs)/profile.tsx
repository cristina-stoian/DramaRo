import { Text } from "react-native";
import { router } from "expo-router";
import { Page, Action } from "../../ui";
import { s } from "../../theme";
export default function Profile() {
  return (
    <Page title="Profil">
      <Text style={s.display}>Bine ai venit!</Text>
      <Text style={s.meta}>Mod vizitator</Text>
      <Action
        primary
        label="DramaRO+"
        onPress={() => router.push("/premium")}
      />
      <Action
        glass
        label="Istoric vizionare"
        onPress={() => router.push("/history")}
      />
      <Action
        glass
        label="Setări și preferințe de redare"
        onPress={() => router.push("/settings")}
      />
      <Text style={s.section}>Despre DramaRO</Text>
      <Text style={s.body}>Povești intense. Momente scurte.</Text>
      <Text style={s.meta}>
        Prototip local cu seriale fictive. Toate episoadele folosesc același
        videoclip demonstrativ.
      </Text>
      <Text style={s.section}>Ajutor și suport</Text>
      <Text style={s.body}>
        Atinge ecranul pentru comenzi. Glisează în sus pentru episodul următor
        sau în jos pentru cel anterior.
      </Text>
      <Text style={s.section}>Confidențialitate</Text>
      <Text style={s.body}>
        Lista, istoricul și preferințele sunt salvate pe acest dispozitiv. Poți
        elimina seriale din listă și din istoric.
      </Text>
    </Page>
  );
}
