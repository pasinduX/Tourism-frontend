import Link from "next/link";
import { AlbumView } from "@/components/album/AlbumView";
import type { AlbumPayload } from "@/lib/album-types";

const img = (id: string, w = 1600) => `https://images.unsplash.com/${id}?w=${w}&q=85`;

const M = (
  id: string,
  photoId: string,
  category: string,
  tags: string[],
  orientation: "landscape" | "portrait" = "landscape",
) => ({
  id,
  urls: { large: img(photoId, 1800), medium: img(photoId, 900), thumbnail: img(photoId, 400) },
  orientation,
  ai: { category, scene_tags: tags },
});

const TRIP: AlbumPayload = {
  album: { id: "trip-japan-26", title: "Japan, Spring '26", couple_names: ["Maya", "Leo", "Aiko", "Ravi", "Sam"] },
  hero: {
    title: "Two Weeks in Japan",
    quote: "We came for the cherry blossoms. We left with each other's photos.",
    cover_media_id: "cover",
  },
  sections: [
    {
      id: "tokyo",
      type: "city",
      title: "Tokyo · Neon & Noodles",
      quote: "Shibuya at midnight, ramen at 2am, repeat.",
      layout: "cinematic",
      pace: "upbeat",
      dominant_color: "#FF6B6B",
      items: [
        { media_id: "tokyo1", role: "hero", presentation: "feature", size: "xl" },
        { media_id: "tokyo2", role: "hero", presentation: "feature", size: "xl" },
        { media_id: "tokyo3", role: "filler", presentation: "feature", size: "lg" },
      ],
    },
    {
      id: "kyoto",
      type: "city",
      title: "Kyoto · Temples & Tea",
      quote: "Bamboo whispers and bronze bells at dawn.",
      layout: "masonry",
      pace: "slow",
      dominant_color: "#88C9A1",
      items: [
        { media_id: "kyoto1", role: "hero", presentation: "feature", size: "xl" },
        { media_id: "kyoto2", role: "hero", presentation: "feature", size: "lg" },
        { media_id: "kyoto3", role: "filler", presentation: "thumbnail", size: "md" },
        { media_id: "kyoto4", role: "filler", presentation: "thumbnail", size: "md" },
      ],
    },
    {
      id: "mountains",
      type: "nature",
      title: "Fuji & the Five Lakes",
      quote: "We woke up at 4am. Worth every minute.",
      layout: "cinematic",
      pace: "calm",
      dominant_color: "#7AB7E8",
      items: [
        { media_id: "fuji1", role: "hero", presentation: "feature", size: "xl" },
        { media_id: "fuji2", role: "hero", presentation: "feature", size: "xl" },
      ],
    },
    {
      id: "food",
      type: "food",
      title: "Everything We Ate",
      quote: "Yes, all of it. No regrets.",
      layout: "collage",
      pace: "upbeat",
      dominant_color: "#E8B84A",
      items: [
        { media_id: "food1", role: "hero", presentation: "feature", size: "xl" },
        { media_id: "food2", role: "filler", presentation: "thumbnail", size: "md" },
        { media_id: "food3", role: "filler", presentation: "thumbnail", size: "md" },
        { media_id: "food4", role: "filler", presentation: "thumbnail", size: "sm" },
      ],
    },
    {
      id: "friends",
      type: "candid",
      title: "Us, Mostly Laughing",
      quote: "The trip we'll be telling stories about for years.",
      layout: "masonry",
      pace: "steady",
      dominant_color: "#D4A574",
      items: [
        { media_id: "f1", role: "hero", presentation: "feature", size: "xl" },
        { media_id: "f2", role: "filler", presentation: "thumbnail", size: "md" },
        { media_id: "f3", role: "filler", presentation: "thumbnail", size: "md" },
      ],
    },
  ],
  featured_memory_ids: ["cover", "tokyo1", "kyoto1", "fuji1", "food1", "f1", "kyoto2", "tokyo2"],
  media: {
    cover: M("cover", "photo-1492571350019-22de08371fd3", "city", ["tokyo", "skyline", "sunset"]),
    tokyo1: M("tokyo1", "photo-1542051841857-5f90071e7989", "city", ["shibuya", "neon", "night"]),
    tokyo2: M("tokyo2", "photo-1554797589-7241bb691973", "city", ["street", "ramen", "lanterns"]),
    tokyo3: M("tokyo3", "photo-1480796927426-f609979314bd", "city", ["tower", "evening"]),
    kyoto1: M("kyoto1", "photo-1528360983277-13d401cdc186", "temple", ["torii", "fushimi", "red"]),
    kyoto2: M("kyoto2", "photo-1545569310-c55cdcaae0eb", "nature", ["bamboo", "arashiyama"]),
    kyoto3: M("kyoto3", "photo-1493976040374-85c8e12f0c0e", "temple", ["pagoda", "spring"]),
    kyoto4: M("kyoto4", "photo-1526481280690-3e2f15ec5b6c", "temple", ["lanterns", "stone"]),
    fuji1: M("fuji1", "photo-1490806843957-31f4c9a91c65", "nature", ["fuji", "lake", "sunrise"]),
    fuji2: M("fuji2", "photo-1528164344705-47542687000d", "nature", ["mountain", "snow"]),
    food1: M("food1", "photo-1569718212165-3a8278d5f624", "food", ["sushi", "plate"]),
    food2: M("food2", "photo-1557872943-16a5ac26437e", "food", ["ramen", "broth"]),
    food3: M("food3", "photo-1611143669185-af224c5e3252", "food", ["matcha", "wagashi"]),
    food4: M("food4", "photo-1606755962773-d324e0a13086", "food", ["street", "takoyaki"]),
    f1: M("f1", "photo-1529156069898-49953e39b3ac", "candid", ["friends", "laughing"]),
    f2: M("f2", "photo-1517457373958-b7bdd4587205", "candid", ["walking", "alley"]),
    f3: M("f3", "photo-1528127269322-539801943592", "candid", ["group", "selfie"]),
  },
  stats: {
    total_uploads: 312,
    category_counts: { city: 4, temple: 3, nature: 2, food: 4, candid: 3 },
    featured_count: 8,
  },
};

export default function TouristAlbumPage() {
  return (
    <main className="min-h-screen bg-slate-100 text-slate-950">
      <div className="relative">
        <Link
          href="/tourists"
          className="fixed left-5 top-5 z-50 rounded-full border border-slate-300 bg-white/90 px-4 py-2 text-[10px] uppercase tracking-[0.3em] text-slate-900 shadow-sm backdrop-blur-sm hover:bg-white"
        >
          ← Back
        </Link>
        <AlbumView payload={TRIP} tone="ivory" />
      </div>
    </main>
  );
}
