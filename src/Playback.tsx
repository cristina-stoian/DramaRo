import { useAnimatedValue } from "react-native";
import { useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  Animated,
  AppState,
  Modal,
  Pressable,
  ScrollView,
  Text,
  View,
  useWindowDimensions,
  type GestureResponderEvent,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useVideoPlayer, VideoView } from "expo-video";
import { useEvent, useEventListener } from "expo";
import { router, useIsFocused } from "expo-router";
import { s, c } from "./theme";
import { useLibrary } from "./store";
import { record } from "./domain";
import { Action, Back, GlassSurface } from "./ui";
import { Episodes } from "./content";
import type { Episode, Series } from "./catalog";
function clock(seconds: number) {
  return (
    Math.floor(seconds / 60) +
    ":" +
    String(Math.floor(seconds % 60)).padStart(2, "0")
  );
}
type Props = {
  item: Series;
  episode: Episode;
  index: number;
  retry: () => void;
  change: (next: number) => void;
};
export function Playback({ item, episode, index, retry, change }: Props) {
  const { prefs, progress, update, reduce, reader } = useLibrary(),
    { top, bottom } = useSafeAreaInsets(),
    { width, height } = useWindowDimensions();
  const focused = useIsFocused(),
    [sheet, show] = useState(false),
    [requested, set] = useState(true),
    [tick, reset] = useState(0);
  const [time, position] = useState(0),
    started = useRef(false),
    [ended, setEnded] = useState(false),
    last = useRef(-1);
  const [resume] = useState(() =>
    progress[item.id]?.episode === episode.id ? progress[item.id].time : 0,
  );
  const player = useVideoPlayer(episode.source ?? episode.videoUrl!, (p) => {
    p.timeUpdateEventInterval = 0.25;
  });
  const { status } = useEvent(player, "statusChange", {
    status: player.status,
  });
  const { isPlaying } = useEvent(player, "playingChange", {
    isPlaying: player.playing,
  });
  const visible = requested || reader || status !== "readyToPlay" || !isPlaying;
  const duration = player.duration || episode.duration || 0;
  const opacity = useAnimatedValue(1),
    slide = useAnimatedValue(reduce ? 0 : 60);
  const tap = useRef<ReturnType<typeof setTimeout> | null>(null),
    origin = useRef({ x: 0, y: 0 });
  function reveal() {
    set(true);
    reset((n) => n + 1);
  }
  function save(t: number, done = false, next?: Episode) {
    if (!duration) return;
    update((old) => {
      const p = record(old.progress[item.id], episode.id, t, duration, done);
      if (next && !next.premium) {
        p.episode = next.id;
        p.duration = next.duration ?? 0;
      }
      return { ...old, progress: { ...old.progress, [item.id]: p } };
    });
  }
  function pause() {
    player.pause();
    if (started.current && !ended) save(player.currentTime);
    reveal();
  }
  function go(next: number) {
    if (!item.episodes[next]) return;
    pause();
    show(false);
    change(next);
  }
  useEventListener(player, "timeUpdate", ({ currentTime }) => {
    if (!started.current || ended) return;
    position(currentTime);
    if (player.playing && Math.floor(currentTime) !== last.current) {
      last.current = Math.floor(currentTime);
      save(currentTime);
    }
  });
  useEventListener(player, "playToEnd", () => {
    if (ended) return;
    setEnded(true);
    const next = item.episodes[index + 1];
    save(0, true, next);
    reveal();
    if (
      next &&
      prefs.autoplay &&
      focused &&
      !sheet &&
      AppState.currentState === "active"
    )
      change(index + 1);
  });
  useEffect(() => {
    setRate(player, prefs.speed);
  }, [player, prefs.speed]);
  useEffect(() => {
    if (
      status === "readyToPlay" &&
      focused &&
      !sheet &&
      !started.current &&
      AppState.currentState === "active"
    ) {
      started.current = true;
      if (resume > 0 && resume < player.duration) seekTo(player, resume);
      player.play();
    }
    if (!focused || sheet) player.pause();
  }, [status, focused, player, resume, sheet]);
  useEffect(() => {
    const sub = AppState.addEventListener("change", (state) => {
      if (state !== "active") {
        player.pause();
        set(true);
      }
    });
    return () => {
      sub.remove();
      if (tap.current) clearTimeout(tap.current);
    };
  }, [player]);
  useEffect(() => {
    Animated.timing(slide, {
      toValue: 0,
      duration: 300,
      useNativeDriver: true,
    }).start();
  }, [slide]);
  useEffect(() => {
    Animated.timing(opacity, {
      toValue: visible ? 1 : 0,
      duration: reduce ? 0 : 200,
      useNativeDriver: true,
    }).start();
    if (!visible || !isPlaying || reader || sheet) return;
    const id = setTimeout(() => set(false), 3100);
    return () => clearTimeout(id);
  }, [isPlaying, reader, visible, tick, opacity, reduce, sheet]);
  function seek(offset: number) {
    reveal();
    const t = Math.max(
      0,
      Math.min(duration, (ended ? duration : player.currentTime) + offset),
    );
    setEnded(false);
    seekTo(player, t);
    position(t);
    save(t);
  }
  function release(e: GestureResponderEvent) {
    const dy = e.nativeEvent.pageY - origin.current.y,
      dx = e.nativeEvent.pageX - origin.current.x;
    if (Math.abs(dy) > 65 && Math.abs(dy) > Math.abs(dx)) {
      go(index + (dy < 0 ? 1 : -1));
      return;
    }
    if (tap.current) {
      clearTimeout(tap.current);
      tap.current = null;
      seek(e.nativeEvent.pageX < width / 2 ? -10 : 10);
    } else
      tap.current = setTimeout(() => {
        tap.current = null;
        set((v) => !v);
      }, 240);
  }
  return (
    <View style={s.root}>
      <Animated.View style={[s.fill, { transform: [{ translateY: slide }] }]}>
        <VideoView
          style={s.fill}
          nativeControls={false}
          contentFit="contain"
          player={player}
        />
      </Animated.View>
      <View
        accessible={false}
        style={s.fill}
        onStartShouldSetResponder={() => true}
        onResponderGrant={(e) => {
          origin.current = { x: e.nativeEvent.pageX, y: e.nativeEvent.pageY };
        }}
        onResponderRelease={release}
      />
      <Animated.View
        pointerEvents={visible ? "box-none" : "none"}
        accessibilityElementsHidden={!visible}
        importantForAccessibility={visible ? "auto" : "no-hide-descendants"}
        style={[
          s.fill,
          {
            opacity,
            justifyContent: "space-between",
            paddingHorizontal: 16,
            paddingTop: top + 8,
            paddingBottom: bottom + 12,
          },
        ]}
        onTouchStart={() => reset((n) => n + 1)}
      >
        <View style={s.row}>
          <Back />
          <View
            style={{
              flex: 1,
              padding: 8,
              backgroundColor: c.overlayDark,
              borderRadius: 12,
            }}
          >
            <Text style={s.bold}>{item.title}</Text>
            <Text style={s.body}>Episodul {episode.number} · demo</Text>
          </View>
        </View>
        {status === "error" ? (
          <View style={s.panel}>
            <Text style={s.body}>
              Videoclipul nu poate fi redat. Verifică dacă este disponibil.
            </Text>
            <Action primary label="Reîncearcă" onPress={retry} />
          </View>
        ) : status !== "readyToPlay" ? (
          <ActivityIndicator accessibilityLabel="Se încarcă" color={c.ink} />
        ) : (
          <View pointerEvents="box-none" style={[s.row, s.center, { gap: 24 }]}>
            <Action
              glass
              icon="play-back"
              label="Înapoi 10 secunde"
              onPress={() => seek(-10)}
            />
            <Action
              glass
              icon={isPlaying ? "pause" : ended ? "refresh" : "play"}
              size={34}
              style={{ width: 68 }}
              label={isPlaying ? "Pauză" : "Redă"}
              onPress={() => {
                reveal();
                if (isPlaying) pause();
                else {
                  if (ended) {
                    setEnded(false);
                    seekTo(player, 0);
                  }
                  player.play();
                }
              }}
            />
            <Action
              glass
              icon="play-forward"
              label="Înainte 10 secunde"
              onPress={() => seek(10)}
            />
          </View>
        )}
        <View
          style={{
            backgroundColor: c.overlayDark,
            padding: 12,
            borderRadius: 24,
            gap: 12,
          }}
        >
          <View style={[s.row, { justifyContent: "space-between" }]}>
            <Text style={s.body}>{clock(ended ? duration : time)}</Text>
            <Text style={s.body}>{clock(duration)}</Text>
          </View>
          <View
            style={{ height: 5, borderRadius: 4, backgroundColor: c.muted }}
          >
            <View
              style={{
                borderRadius: 4,
                backgroundColor: c.ink,
                height: 5,
                width: `${ended ? 100 : Math.min(100, (time * 100) / (duration || 1))}%`,
              }}
            />
          </View>
          <View
            style={[
              s.row,
              { justifyContent: "space-between", flexWrap: "wrap", gap: 4 },
            ]}
          >
            {index > 0 && (
              <Action
                icon="play-skip-back"
                label="Episodul anterior"
                onPress={() => go(index - 1)}
              />
            )}
            <Action
              glass
              icon="list"
              text={width > 365}
              label="Episoade"
              onPress={() => {
                pause();
                show(true);
              }}
            />
            <Action
              label={String(prefs.speed).replace(".", ",") + "×"}
              onPress={() => {
                pause();
                router.push("/settings");
              }}
            />
            {index + 1 < item.episodes.length && (
              <Action
                icon="play-skip-forward"
                label="Episodul următor"
                onPress={() => go(index + 1)}
              />
            )}
          </View>
        </View>
      </Animated.View>
      <Modal
        visible={sheet}
        transparent
        animationType={reduce ? "none" : "slide"}
        onRequestClose={() => show(false)}
      >
        <View
          style={{
            flex: 1,
            justifyContent: "flex-end",
            backgroundColor: c.overlayDark,
          }}
        >
          <Pressable
            style={{ flex: 1 }}
            accessibilityLabel="Închide"
            onPress={() => show(false)}
          />
          <GlassSurface
            style={{
              maxHeight: height * 0.78,
              padding: 20,
              paddingBottom: bottom + 16,
            }}
          >
            <View
              style={[s.row, { justifyContent: "space-between" }]}
              onStartShouldSetResponder={() => true}
              onResponderGrant={(e) => {
                origin.current.y = e.nativeEvent.pageY;
              }}
              onResponderRelease={(e) => {
                if (e.nativeEvent.pageY - origin.current.y > 55) show(false);
              }}
            >
              <Text style={s.section}>Episoade</Text>
              <Action
                label="Închide"
                icon="close"
                onPress={() => show(false)}
              />
            </View>
            <ScrollView contentContainerStyle={{ gap: 8 }}>
              <Episodes item={item} current={episode.id} select={go} />
            </ScrollView>
          </GlassSurface>
        </View>
      </Modal>
    </View>
  );
}

// Expo Video exposes writable properties on its native player.
function seekTo(player: import("expo-video").VideoPlayer, seconds: number) {
  player.currentTime = seconds;
}
function setRate(player: import("expo-video").VideoPlayer, rate: number) {
  player.playbackRate = rate;
}
