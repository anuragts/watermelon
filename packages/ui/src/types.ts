export type LinkFilter = "all" | "unread" | "read" | "favorites" | "archived";

export interface LinkMetadata {
  url: string;
  title: string;
  description: string;
  favicon: string;
  ogImage: string;
  domain: string;
}

export interface TagColor {
  name: string;
  value: string;
}

export type ViewMode = "grid" | "list";
