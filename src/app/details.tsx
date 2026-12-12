import { useAnimatedValue, Animated, View, Text } from "react-native";
import { useEffect } from "react";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useLocalSearchParams } from "expo-router";
import { series } from "../catalog";
import { HeroBanner, Episodes, play } from "../content";
import { Back, Page } from "../ui";
import { s, motion } from "../theme";
import { useLibrary } from "../store";
export default function Details() {
  const { id } = useLocalSearchParams(),
    item = series.find((x) => x.id === id),
    { top, bottom } = useSafeAreaInsets(),
    { reduce } = useLibrary();
  const v = useAnimatedValue(reduce ? 1 : 0);
  useEffect(() => {
    Animated.timing(v, {
      toValue: 1,
      duration: reduce ? 0 : motion.cinematic,
      useNativeDriver: true,
    }).start();
  }, [v, reduce]);
  if (!item) return <Page stack title="Serial indisponibil" />;
  return (
    <View style={s.root}>
      <Animated.ScrollView
        contentContainerStyle={{ paddingBottom: bottom + 24 }}
      >
        <Animated.View
          style={{
            opacity: v,
            transform: [
              {
                scale: v.interpolate({
                  inputRange: [0, 1],
                  outputRange: [0.96, 1],
                }),
              },
            ],
          }}
        >
          <HeroBanner item={item} detail />
        </Animated.View>
        <View style={s.pad}>
          <Text style={s.section}>Episoade</Text>
          <Episodes item={item} select={(index) => play(item, index)} />
        </View>
      </Animated.ScrollView>
      <View style={{ position: "absolute", top: top + 8, left: 20 }}>
        <Back />
      </View>
    </View>
  );
}
