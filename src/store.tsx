import {
  createContext,
  useContext,
  useState,
  useEffect,
  type ReactNode,
} from "react";
import Storage from "expo-sqlite/kv-store";
import { AccessibilityInfo, Text } from "react-native";
import type { Favorite, WatchProgress, PlaybackPreferences } from "./domain";
import { s } from "./theme";
type Library = {
  saved: Favorite[];
  progress: Record<string, WatchProgress>;
  prefs: PlaybackPreferences;
};
const initial: Library = {
  saved: [],
  progress: {},
  prefs: { autoplay: true, speed: 1 },
};
const key = "dramaro.library.v1";
function read() {
  try {
    const value = JSON.parse(Storage.getItemSync(key) ?? "null");
    if (value && Array.isArray(value.saved) && value.progress && value.prefs)
      return value as Library;
  } catch {
    return null;
  }
  return initial;
}
function useStore() {
  const [data, set] = useState(read);
  const [error, fail] = useState(!data);
  const [reduce, motion] = useState(true),
    [solid, transparency] = useState(true),
    [reader, voice] = useState(false);
  useEffect(() => {
    AccessibilityInfo.isReduceMotionEnabled().then(motion);
    AccessibilityInfo.isReduceTransparencyEnabled().then(transparency);
    AccessibilityInfo.isScreenReaderEnabled().then(voice);
    const subs = [
      AccessibilityInfo.addEventListener("reduceMotionChanged", motion),
      AccessibilityInfo.addEventListener(
        "reduceTransparencyChanged",
        transparency,
      ),
      AccessibilityInfo.addEventListener("screenReaderChanged", voice),
    ];
    return () => subs.forEach((sub) => sub.remove());
  }, []);
  useEffect(() => {
    if (data && data !== initial && !error) {
      try {
        Storage.setItemSync(key, JSON.stringify(data));
      } catch {
        queueMicrotask(() => fail(true));
      }
    }
  }, [data, error]);
  return {
    ...(data ?? initial),
    error,
    reduce,
    solid,
    reader,
    update: (fn: (old: Library) => Library) => set((old) => fn(old ?? initial)),
  };
}
const Context = createContext<ReturnType<typeof useStore> | null>(null);
export const useLibrary = () => useContext(Context)!;
export function LibraryProvider({ children }: { children: ReactNode }) {
  const value = useStore();
  return (
    <Context.Provider value={value}>
      {value.error && (
        <Text style={[s.body, { paddingTop: 60 }]}>
          Salvarea locală nu este disponibilă.
        </Text>
      )}
      {children}
    </Context.Provider>
  );
}
