import type { Episode, Series } from "./catalog";
export interface CatalogService {
  list(): Promise<Series[]>;
  publishFromStudio?(series: Series): Promise<void>;
}
export interface MediaService {
  resolve(episode: Episode): Promise<string>;
}
