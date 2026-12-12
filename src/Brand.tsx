import { useAnimatedValue, Animated, Image, Text, View } from "react-native";
import { useEffect, useState } from "react";
import Svg, { Path } from "react-native-svg";
import { s, c, motion } from "./theme";
import { useLibrary } from "./store";
export function BrandMark() {
  return (
    <View accessible accessibilityLabel="DramaRO" style={[s.row, { gap: 5 }]}>
      <Svg width={36} height={38} viewBox="0 0 40 42">
        <Path
          fill={c.ink}
          fillRule="evenodd"
          d="M3 7Q3 2 8 4Q20 8 32 4Q37 2 37 7L36 20C35 31 25 39 20 39C15 39 5 31 4 20ZM9 15C8 20 15 22 17 18Q17 16 11 14Q9 13 9 15ZM31 15C32 20 25 22 23 18Q23 16 29 14Q31 13 31 15ZM13 26Q20 29 27 25Q21 35 13 26Z"
        />
      </Svg>
      <Text style={[s.title, { letterSpacing: -1 }]}>RO</Text>
    </View>
  );
}
export function AppMonogram() {
  return (
    <Image
      source={require("../assets/branding/mark.png")}
      style={{ width: 124, height: 124 }}
    />
  );
}
export function Intro() {
  const { reduce } = useLibrary(),
    [done, finish] = useState(false),
    v = useAnimatedValue(0);
  useEffect(() => {
    const a = Animated.timing(v, {
      toValue: 1,
      duration: motion.launch,
      useNativeDriver: true,
    });
    a.start(({ finished }) => {
      if (finished) finish(true);
    });
    return () => a.stop();
  }, [v]);
  return done ? null : (
    <Animated.View
      pointerEvents="none"
      accessible={false}
      style={[
        s.fill,
        s.center,
        {
          backgroundColor: c.brand,
          opacity: v.interpolate({
            inputRange: [0, 0.75, 1],
            outputRange: [1, 1, 0],
          }),
        },
      ]}
    >
      <Animated.View
        style={{
          opacity: v,
          transform: [
            {
              scale: reduce
                ? 1
                : v.interpolate({ inputRange: [0, 1], outputRange: [0.92, 1] }),
            },
          ],
        }}
      >
        <AppMonogram />
      </Animated.View>
      <Animated.Text
        style={[
          s.title,
          {
            opacity: v.interpolate({
              inputRange: [0, 0.35, 0.7],
              outputRange: [0, 0, 1],
            }),
          },
        ]}
      >
        dramaRO
      </Animated.Text>
    </Animated.View>
  );
}
