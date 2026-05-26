export type AlbumMedia = {
  id: string;
  urls: {
    large: string;
    medium: string;
    thumbnail: string;
  };
  orientation: "landscape" | "portrait";
  ai: {
    category: string;
    scene_tags: string[];
  };
};

export type AlbumItem = {
  media_id: string;
  role: string;
  presentation: string;
  size: string;
};

export type AlbumSection = {
  id: string;
  type: string;
  title: string;
  quote: string;
  layout: string;
  pace: string;
  dominant_color: string;
  items: AlbumItem[];
};

export type AlbumPayload = {
  album: {
    id: string;
    title: string;
    couple_names: string[];
  };
  hero: {
    title: string;
    quote: string;
    cover_media_id: string;
  };
  sections: AlbumSection[];
  featured_memory_ids: string[];
  media: Record<string, AlbumMedia>;
  stats: {
    total_uploads: number;
    category_counts: Record<string, number>;
    featured_count: number;
  };
};
