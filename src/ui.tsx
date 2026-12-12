import { useAnimatedValue } from "react-native";
import { type ReactNode, type ComponentProps } from "react";
import {
  Animated,
  View,
  Text,
  Pressable,
  Platform,
  ScrollView,
  type ViewStyle,
  type StyleProp,
} from "react-native";
import {
  GlassView,
  isLiquidGlassAvailable,
  isGlassEffectAPIAvailable,
} from "expo-glass-effect";
import { BlurView } from "expo-blur";
import Ionicons from "@expo/vector-icons/Ionicons";
import { selectionAsync } from "expo-haptics";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { router } from "expo-router";
import { useLibrary } from "./store";
import { c, s, motion } from "./theme";
export type Icon = ComponentProps<typeof Ionicons>["name"];
export function Glyph({
  name,
  size = 22,
  color = c.ink,
}: {
  name: Icon;
  size?: number;
  color?: string;
}) {
  return <Ionicons accessible={false} name={name} size={size} color={color} />;
}
export function GlassSurface({
  children,
  style,
}: {
  children?: ReactNode;
  style?: StyleProp<ViewStyle>;
}) {
  const { solid } = useLibrary();
  const glass = !solid && Platform.OS === "ios";
  return (
    <View
      style={[
        {
          borderRadius: 28,
          borderWidth: 1,
          borderColor: c.glassBorder,
          overflow: "hidden",
          backgroundColor: glass ? c.overlayDark : c.panel,
        },
        style,
      ]}
    >
      {glass &&
        (isGlassEffectAPIAvailable() && isLiquidGlassAvailable() ? (
          <GlassView
            style={s.fill}
            colorScheme="dark"
            glassEffectStyle="regular"
          />
        ) : (
          <BlurView tint="dark" intensity={42} style={s.fill} />
        ))}
      {children}
    </View>
  );
}
export function Action({
  label,
  icon,
  text,
  onPress,
  style,
  selected,
  primary = false,
  glass = false,
  size,
}: {
  label: string;
  icon?: Icon;
  text?: boolean;
  onPress: () => void;
  style?: StyleProp<ViewStyle>;
  selected?: boolean;
  primary?: boolean;
  glass?: boolean;
  size?: number;
}) {
  const { reduce } = useLibrary(),
    scale = useAnimatedValue(1);
  function animate(toValue: number) {
    if (!reduce)
      Animated.timing(scale, {
        toValue,
        duration: motion.fast,
        useNativeDriver: true,
      }).start();
  }
  return (
    <Animated.View style={[{ transform: [{ scale }] }, style]}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={label}
        accessibilityState={{ selected }}
        onPressIn={() => animate(0.96)}
        onPressOut={() => animate(1)}
        onPress={() => {
          if (Platform.OS === "ios") selectionAsync().catch(() => {});
          onPress();
        }}
        style={[
          s.row,
          s.center,
          {
            minHeight: primary ? 54 : 46,
            minWidth: 46,
            paddingHorizontal: text || !icon ? 16 : 0,
            gap: 8,
            borderRadius: 28,
            backgroundColor: primary
              ? c.active
              : selected
                ? c.highlight
                : "transparent",
          },
        ]}
      >
        {glass && !selected && <GlassSurface style={s.fill} />}
        {icon && <Glyph name={icon} size={size} />}
        {(text || !icon) && (
          <Text style={[s.bold, { flexShrink: 1, textAlign: "center" }]}>
            {label}
          </Text>
        )}
      </Pressable>
    </Animated.View>
  );
}
export function back() {
  if (router.canGoBack()) router.back();
  else router.replace("/");
}
export function Back({ close = false }: { close?: boolean }) {
  return (
    <Action
      glass
      icon={close ? "close" : "chevron-back"}
      label={close ? "Închide" : "Înapoi"}
      onPress={back}
    />
  );
}
export function Page({
  title,
  children,
  stack = false,
}: {
  title: string;
  children?: ReactNode;
  stack?: boolean;
}) {
  const { top, bottom } = useSafeAreaInsets();
  return (
    <ScrollView
      style={s.root}
      keyboardShouldPersistTaps="handled"
      contentContainerStyle={[
        s.pad,
        { paddingTop: top + 16, paddingBottom: bottom + (stack ? 32 : 132) },
      ]}
    >
      <View style={s.row}>
        {stack && <Back />}
        <Text accessibilityRole="header" style={[s.title, { flex: 1 }]}>
          {title}
        </Text>
      </View>
      {children}
    </ScrollView>
  );
}
