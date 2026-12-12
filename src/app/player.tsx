import { useState } from "react";
import { useLocalSearchParams, router } from "expo-router";
import { series } from "../catalog";
import { Page, Action } from "../ui";
import { Playback } from "../Playback";
import { target } from "../domain";
import Premium from "./premium";
export default function Player() {
  const { id, episode } = useLocalSearchParams(),
    item = series.find((x) => x.id === id);
  const [index, set] = useState(
    () => item?.episodes.findIndex((x) => x.id === episode) ?? -1,
  );
  const [attempt, retry] = useState(0);
  const ep = item ? target(item.episodes, index) : "missing";
  if (ep === "locked") return <Premium />;
  if (!item || ep === "missing" || !(ep.source ?? ep.videoUrl))
    return (
      <Page stack title="Videoclip indisponibil">
        <Action label="Reîncearcă" onPress={() => retry(attempt + 1)} />
      </Page>
    );
  return (
    <Playback
      key={ep.id + "-" + attempt}
      item={item}
      episode={ep}
      index={index}
      retry={() => retry(attempt + 1)}
      change={(next) => {
        const result = target(item.episodes, next);
        if (result === "locked") router.push("/premium");
        else if (result !== "missing") set(next);
      }}
    />
  );
}
