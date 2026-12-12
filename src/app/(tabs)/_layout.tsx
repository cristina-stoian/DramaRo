import {
  useAnimatedValue,
  Pressable,
  Text,
  Animated,
  useWindowDimensions,
} from "react-native";
import { Tabs } from "expo-router/js-tabs";
import { type ComponentProps, useEffect, useState } from "react";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { GlassSurface, Glyph, type Icon } from "../../ui";
import { c, s, motion } from "../../theme";
import { useLibrary } from "../../store";
const tabs: Record<string, [string, Icon]> = {
  index: ["Acasă", "home-outline"],
  discover: ["Descoperă", "search-outline"],
  library: ["Lista mea", "bookmark-outline"],
  profile: ["Profil", "person-outline"],
};
function FloatingTabBar({
  state,
  navigateToTab,
}: Parameters<NonNullable<ComponentProps<typeof Tabs>["tabBar"]>>[0]) {
  const { bottom } = useSafeAreaInsets(),
    { reduce } = useLibrary(),
    { fontScale } = useWindowDimensions();
  const [width, setWidth] = useState(0),
    x = useAnimatedValue(0);
  const cell = width / state.routes.length;
  useEffect(() => {
    Animated.timing(x, {
      toValue: cell * state.index,
      duration: reduce ? 0 : motion.navigation,
      useNativeDriver: true,
    }).start();
  }, [x, cell, state.index, reduce]);
  return (
    <GlassSurface
      style={{
        position: "absolute",
        bottom: Math.max(bottom, 12),
        left: 12,
        right: 12,
        borderRadius: 36,
        padding: 5,
      }}
    >
      <Animated.View
        onLayout={(e) => setWidth(e.nativeEvent.layout.width)}
        style={{ flexDirection: "row" }}
      >
        <Animated.View
          style={{
            position: "absolute",
            top: 0,
            bottom: 0,
            width: cell,
            transform: [{ translateX: x }],
            borderRadius: 32,
            backgroundColor: c.active,
          }}
        />
        {state.routes.map((route, i) => {
          const [label, icon] = tabs[route.name],
            active = state.index === i,
            color = active ? c.ink : c.soft;
          return (
            <Pressable
              key={route.key}
              accessibilityRole="tab"
              accessibilityState={{ selected: active }}
              accessibilityLabel={label}
              onPress={() => navigateToTab(route.key)}
              style={[s.center, { flex: 1, minHeight: 56, gap: 3 }]}
            >
              <Glyph name={icon} color={color} size={active ? 24 : 22} />
              {fontScale < 1.8 && (
                <Text
                  style={{
                    color,
                    fontSize: 12,
                    fontWeight: active ? "700" : "400",
                  }}
                >
                  {label}
                </Text>
              )}
            </Pressable>
          );
        })}
      </Animated.View>
    </GlassSurface>
  );
}
export default function Shell() {
  return (
    <Tabs
      screenOptions={{ headerShown: false, tabBarHideOnKeyboard: true }}
      tabBar={(props) => <FloatingTabBar {...props} />}
    >
      {Object.keys(tabs).map((name) => (
        <Tabs.Screen key={name} name={name} />
      ))}
    </Tabs>
  );
}
