import Constants from "expo-constants";
import {
  useAnimatedValue,
  Animated,
  View,
  ScrollView,
  Text,
  useWindowDimensions,
} from "react-native";
import { useState } from "react";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { BrandMark } from "../../Brand";
import { Action, GlassSurface } from "../../ui";
import { HeroBanner, Card } from "../../content";
import { series } from "../../catalog";
import { s, c } from "../../theme";
import { History } from "../../History";
export default function Home() {
  const { top, bottom } = useSafeAreaInsets(),
    { width } = useWindowDimensions(),
    y = useAnimatedValue(0),
    [page, set] = useState(0);
  const featured = series.slice(0, 2);
  return (
    <View style={s.root}>
      <Animated.ScrollView
        scrollEventThrottle={16}
        onScroll={Animated.event([{ nativeEvent: { contentOffset: { y } } }], {
          useNativeDriver: true,
        })}
        contentContainerStyle={{ paddingBottom: bottom + 120 }}
      >
        {!series.length && (
          <Text style={[s.body, { marginTop: top + 100 }]}>
            Catalogul este momentan gol.
          </Text>
        )}
        <ScrollView
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onMomentumScrollEnd={(e) =>
            set(Math.round(e.nativeEvent.contentOffset.x / width))
          }
        >
          {featured.map((item) => (
            <HeroBanner key={item.id} item={item} y={y} />
          ))}
        </ScrollView>
        <View style={[s.row, s.center]}>
          {featured.map((item, i) => (
            <View
              key={item.id}
              style={{
                width: page === i ? 22 : 6,
                height: 6,
                borderRadius: 4,
                backgroundColor: i === page ? c.ink : c.muted,
              }}
            />
          ))}
        </View>
        <View style={s.pad}>
          <History compact />
        </View>
        {!!series.length && (
          <>
            <Text style={[s.section, { marginHorizontal: 20 }]}>
              Descoperă povești noi
            </Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={s.pad}
            >
              {series
                .filter((item) => item !== featured[page])
                .map((item) => (
                  <Card
                    key={item.id}
                    item={item}
                    width={Math.min(190, width * 0.39)}
                  />
                ))}
            </ScrollView>
          </>
        )}
      </Animated.ScrollView>
      <View
        style={[
          s.row,
          {
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            paddingLeft: 20,
            paddingRight: __DEV__ && Constants.expoGoConfig ? 72 : 20,
            paddingTop: top + 4,
            paddingBottom: 8,
            justifyContent: "space-between",
          },
        ]}
      >
        <Animated.View
          style={[
            s.fill,
            {
              opacity: y.interpolate({
                inputRange: [0, 125],
                outputRange: [0, 1],
                extrapolate: "clamp",
              }),
            },
          ]}
        >
          <GlassSurface style={[s.fill, { borderRadius: 0, borderWidth: 0 }]} />
        </Animated.View>
        <BrandMark />
        <Action
          glass
          icon="search-outline"
          label="Caută seriale"
          onPress={() => router.navigate("/discover")}
        />
      </View>
    </View>
  );
}
