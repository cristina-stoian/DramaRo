import { Page } from "../ui";
import { History } from "../History";
export default function Recent() {
  return (
    <Page stack title="Istoric vizionare">
      <History full />
    </Page>
  );
}
