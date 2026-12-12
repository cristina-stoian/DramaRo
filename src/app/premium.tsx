import { View, ScrollView, Text } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Action, Back, back, Glyph } from "../ui";
import { s, c } from "../theme";
import { previewPrice } from "../domain";
export default function Premium() {
  const { top, bottom } = useSafeAreaInsets();
  return (
    <LinearGradient style={{ flex: 1 }} colors={[c.brand, c.bg, c.bg]}>
      <ScrollView
        contentContainerStyle={[
          s.pad,
          { paddingTop: top + 12, paddingBottom: bottom + 24, flexGrow: 1 },
        ]}
      >
        <View style={{ alignSelf: "flex-end" }}>
          <Back close />
        </View>
        <Text style={s.title}>dramaRO+</Text>
        <Text style={s.display}>Povestea continuă, fără limite.</Text>
        <Text style={s.meta}>Beneficii propuse pentru abonament</Text>
        {[
          "Acces la toate episoadele",
          "Toate serialele disponibile",
          "Vizionare fără reclame",
          "Anulezi oricând",
        ].map((label) => (
          <View key={label} style={s.row}>
            <Glyph name="checkmark" />
            <Text style={[s.body, { flex: 1 }]}>{label}</Text>
          </View>
        ))}
        <View style={{ flex: 1 }} />
        <Text style={s.section}>{previewPrice}</Text>
        <Text style={s.meta}>
          Preț ilustrativ. Abonamentul nu este activ. Nu se efectuează nicio
          plată.
        </Text>
        <Action primary label="Înapoi la conținutul gratuit" onPress={back} />
      </ScrollView>
    </LinearGradient>
  );
}
