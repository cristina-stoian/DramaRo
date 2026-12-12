export type Genre =
  "Romantism" | "Mister" | "Dramă" | "Familie" | "Comedie" | "Thriller";
export type Favorite = string;
export type WatchProgress = {
  episode: string;
  time: number;
  duration: number;
  completed: string[];
  updated: number;
};
export type PlaybackPreferences = { autoplay: boolean; speed: number };
export type SubscriptionStatus = "visitor" | "verified";
export interface SubscriptionService {
  status(): Promise<SubscriptionStatus>;
}
export const previewPrice = "29,99 lei / lună";
export const normalize = (text: string) =>
  text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim()
    .toLowerCase();
export function target<T extends { premium: boolean }>(
  episodes: T[],
  index: number,
) {
  const episode = episodes[index];
  return !episode ? "missing" : episode.premium ? "locked" : episode;
}
export function record(
  previous: WatchProgress | undefined,
  episode: string,
  time: number,
  duration: number,
  ended = false,
): WatchProgress {
  const completed = new Set(previous?.completed);
  if (ended) completed.add(episode);
  return {
    episode,
    time: ended ? 0 : Math.min(duration, Math.max(0, time)),
    duration,
    completed: [...completed],
    updated: Date.now(),
  };
}
export function toggleFavorite(saved: Favorite[], id: Favorite) {
  return saved.includes(id)
    ? saved.filter((key) => key !== id)
    : [id, ...saved];
}
