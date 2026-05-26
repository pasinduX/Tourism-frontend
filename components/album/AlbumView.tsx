import type { AlbumPayload } from "@/lib/album-types";

const TONES = {
  ivory: {
    bg: "bg-slate-50 text-slate-900",
    accent: "text-sky-700",
    card: "bg-white",
  },
  blue: {
    bg: "bg-sky-950 text-white",
    accent: "text-cyan-300",
    card: "bg-slate-900",
  },
  green: {
    bg: "bg-emerald-950 text-white",
    accent: "text-emerald-300",
    card: "bg-emerald-900",
  },
} as const;

type Props = {
  payload: AlbumPayload;
  tone?: keyof typeof TONES;
};

export function AlbumView({ payload, tone = "ivory" }: Props) {
  const styles = TONES[tone];
  const featured = payload.featured_memory_ids
    .map((id: string) => payload.media[id])
    .filter((item): item is AlbumPayload["media"][string] => Boolean(item));

  return (
    <div className={`${styles.bg} min-h-screen`}>
      <section className="relative overflow-hidden">
        <img
          src={payload.media[payload.hero.cover_media_id].urls.large}
          alt={payload.album.title}
          className="h-[56vh] w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/10 to-black/80" />
        <div className="absolute inset-x-0 bottom-0 px-6 pb-16 text-white md:px-10">
          <div className="max-w-3xl">
            <p className="text-sm uppercase tracking-[0.35em] text-cyan-200">Travel Album</p>
            <h1 className="mt-4 text-5xl font-semibold leading-tight md:text-6xl">{payload.hero.title}</h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-100">{payload.hero.quote}</p>
            <div className="mt-8 inline-flex gap-4 rounded-full bg-black/40 px-5 py-3 text-sm uppercase tracking-[0.24em] text-slate-100">
              <span>{payload.stats.total_uploads} uploads</span>
              <span>·</span>
              <span>{payload.stats.featured_count} featured</span>
              <span>·</span>
              <span>{Object.keys(payload.stats.category_counts).length} categories</span>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 md:px-10">
        <div className="grid gap-8 lg:grid-cols-3">
          {featured.map((image) => (
            <div key={image.id} className="overflow-hidden rounded-3xl shadow-lg">
              <img src={image.urls.thumbnail} alt={image.id} className="h-72 w-full object-cover" />
            </div>
          ))}
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-6 pb-20 md:px-10">
        <div className="space-y-20">
          {payload.sections.map((section) => (
            <article key={section.id} className="rounded-[2rem] bg-white p-8 shadow-sm md:p-10">
              <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                <div>
                  <p className="text-sm uppercase tracking-[0.35em] text-slate-500">{section.title}</p>
                  <h2 className="mt-3 text-3xl font-semibold text-slate-900">{section.quote}</h2>
                </div>
                <p className="text-sm text-slate-600">{section.items.length} photos</p>
              </div>
              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                {section.items.map((item) => {
                  const media = payload.media[item.media_id];
                  return (
                    <div key={item.media_id} className="overflow-hidden rounded-3xl bg-slate-100">
                      <img src={media.urls.thumbnail} alt={media.id} className="h-48 w-full object-cover" />
                    </div>
                  );
                })}
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
