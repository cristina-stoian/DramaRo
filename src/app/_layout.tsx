import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { Intro } from "../Brand";
import { LibraryProvider, useLibrary } from "../store";
import { c } from "../theme";
function Routes() {
  const { reduce } = useLibrary();
  return (
    <>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: c.bg },
          animation: reduce ? "none" : "fade",
        }}
      >
        <Stack.Screen name="(tabs)" />
        <Stack.Screen
          name="premium"
          options={{
            presentation: "modal",
            animation: reduce ? "none" : "slide_from_bottom",
          }}
        />
      </Stack>
      <Intro />
    </>
  );
}
export default function Layout() {
  return (
    <LibraryProvider>
      <Routes />
    </LibraryProvider>
  );
}
