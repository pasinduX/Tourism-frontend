export type AlbumPayload = {
  album: {
    id: string;
    title: string;
    destination: string;
    travelers: string[];
  };
  hero: {
    quote: string;
    cover_media_id: string;
  };
  sections: {
    id: string;
    title: string;
    quote: string;
    layout: string;
    items: { media_id: string; role: string }[];
  }[];
  media: Record<
    string,
    {
      id: string;
      urls: { large: string; thumbnail: string };
      ai: { category: string; scene_tags: string[] };
    }
  >;
  stats: {
    total_uploads: number;
    category_counts: Record<string, number>;
    featured_count: number;
  };
};

export function AlbumView({ payload }: { payload: AlbumPayload }) {
  return (
    <div className="mx-auto max-w-6xl px-6 py-20">
      <section className="overflow-hidden rounded-[2rem] bg-white shadow-2xl ring-1 ring-slate-200">
        <div className="relative h-[420px]">
          <img
            src={payload.media[payload.hero.cover_media_id].urls.large}
            alt={payload.album.title}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
          <div className="absolute bottom-10 left-10 max-w-xl text-white">
            <span className="text-sm uppercase tracking-[0.35em] text-sky-200">Travel album</span>
            <h1 className="mt-4 text-4xl font-semibold leading-tight md:text-5xl">{payload.album.title}</h1>
            <p className="mt-4 max-w-md text-sm text-slate-100/90">{payload.hero.quote}</p>
          </div>
        </div>
        <div className="grid gap-6 border-t border-slate-200 bg-slate-50 px-6 py-8 md:grid-cols-3 md:gap-8 md:px-10">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-slate-500">Destination</p>
            <p className="mt-3 text-xl font-semibold text-slate-950">{payload.album.destination}</p>
          </div>
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-slate-500">Travelers</p>
            <p className="mt-3 text-xl font-semibold text-slate-950">{payload.album.travelers.join(" • ")}</p>
          </div>
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-slate-500">Uploads</p>
            <p className="mt-3 text-xl font-semibold text-slate-950">{payload.stats.total_uploads}</p>
          </div>
        </div>
      </section>

      <div className="mt-12 grid gap-8">
        {payload.sections.map((section) => (
          <article key={section.id} className="rounded-[1.75rem] bg-white p-8 shadow-sm ring-1 ring-slate-200">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.35em] text-sky-700">{section.title}</p>
                <h2 className="mt-3 text-3xl font-semibold text-slate-950">{section.quote}</h2>
              </div>
              <p className="text-sm text-slate-600">{section.items.length} photos</p>
            </div>
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {section.items.map((item) => {
                const media = payload.media[item.media_id];
                return (
                  <div key={item.media_id} className="overflow-hidden rounded-3xl bg-slate-100">
                    <img src={media.urls.thumbnail} alt={media.id} className="h-full w-full object-cover" />
                  </div>
                );
              })}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
