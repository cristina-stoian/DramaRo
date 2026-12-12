import type { Genre } from "./domain";
import type { VideoSource } from "expo-video";
export type Episode = {
  id: string;
  number: number;
  title: string;
  premium: boolean;
  source?: VideoSource;
  videoUrl?: string;
  duration?: number;
  subtitleTracks?: { language: string; url: string }[];
  language?: string;
};
export type Series = {
  id: string;
  title: string;
  genre: Genre;
  posterUrl?: string;
  heroImageUrl?: string;
  releaseDate?: string;
  description: string;
  color: string;
  symbol: string;
  episodes: Episode[];
};
function episodes(id: string): Episode[] {
  return [
    "Întâlnirea",
    "Secretul",
    "Alegerea",
    "Trădarea",
    "Confruntarea",
    "Adevărul",
  ].map((title, i) => ({
    id: `${id}-${i + 1}`,
    number: i + 1,
    title,
    duration: 8,
    language: "ro",
    source: require("../assets/demo.mp4"),
    premium: i >= 3,
  }));
}
export const series: Series[] = [
  {
    id: "sotia",
    title: "Soția de conveniență",
    genre: "Romantism",
    description:
      "O căsătorie de fațadă schimbă viețile a doi străini. Dar un secret riscă să distrugă totul.",
    color: "#762c49",
    symbol: "♢",
    episodes: episodes("sotia"),
  },
  {
    id: "mostenire",
    title: "Moștenitoarea secretă",
    genre: "Mister",
    description: "O tânără descoperă că familia ei ascunde o moștenire uriașă.",
    color: "#3c465e",
    symbol: "✧",
    episodes: episodes("mostenire"),
  },
  {
    id: "razbunare",
    title: "Prețul trădării",
    genre: "Dramă",
    description:
      "După o trădare neașteptată, o femeie își reconstruiește viața.",
    color: "#654033",
    symbol: "♠",
    episodes: episodes("razbunare"),
  },
  {
    id: "sefa",
    title: "Șefa de la corporație",
    genre: "Comedie",
    description:
      "Un nou job. O șefă imposibilă. Și un plan care scapă de sub control.",
    color: "#554170",
    symbol: "✦",
    episodes: episodes("sefa"),
  },
];
