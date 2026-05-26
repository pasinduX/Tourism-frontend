import Link from "next/link";

const steps = [
  { n: "01.", t: "One Trip Link", d: "Create a shared trip and send one link to every traveler in your group." },
  { n: "02.", t: "Snap & Upload", d: "Anyone on the trip uploads photos straight from their phone — no app needed." },
  { n: "03.", t: "AI Storyteller", d: "Photos are grouped by city, sunrise, food, hike, nightlife — automatically." },
  { n: "04.", t: "Cinematic Album", d: "A scrollable, share-ready travel album you keep forever." },
];

const features = [
  { k: "AI", t: "Auto chapters by place", d: "Tokyo, Kyoto, Hakone — your trip splits itself into the cities and moments you lived." },
  { k: "Group", t: "Everyone contributes", d: "Friends, family, fellow backpackers — every camera roll, one album." },
  { k: "Live", t: "Live trip wall", d: "Watch new photos arrive as your group keeps exploring during the trip." },
  { k: "Maps", t: "Memories on a map", d: "See your route drawn from photo geotags, country by country." },
  { k: "Privacy", t: "Private or public", d: "Invite-only trips, or share a public link for the family group chat." },
  { k: "Keepsake", t: "Print-ready photo book", d: "Export your album as a hardcover travel book in a single tap." },
];

const tiers = [
  { name: "Weekender", price: "$9", note: "1 trip", desc: "Up to 200 photos, 6 months hosting, shareable web album." },
  { name: "Voyager", price: "$29", note: "Most chosen", desc: "Unlimited photos, AI chapters, live wall, full year of hosting.", featured: true },
  { name: "Globetrotter", price: "$79", note: "Yearly", desc: "Unlimited trips for 12 months, photo-book export, RAW downloads." },
];

const HERO = "https://images.unsplash.com/photo-1500835556837-99ac94a94552?w=1920&q=85";
const G1 = "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=1200&q=80";
const G2 = "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1200&q=80";
const G3 = "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=1200&q=80";
const G4 = "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&q=80";
const G5 = "https://images.unsplash.com/photo-1530521954074-e64f6810b32d?w=1200&q=80";
const G6 = "https://images.unsplash.com/photo-1528127269322-539801943592?w=1200&q=80";

export default function TouristsHomeImpl() {
  return (
    <main className="bg-ivory text-ink">
      {/* NAV */}
      <nav className="fixed top-0 inset-x-0 z-50 flex justify-between items-center px-6 md:px-10 py-6 mix-blend-difference text-white">
        <Link href="/tourists" className="font-serif text-xl md:text-2xl tracking-[0.2em] uppercase">
          Wayfarer
        </Link>
        <div className="hidden md:flex gap-8 items-center text-[10px] uppercase tracking-[0.22em] font-medium">
          <a href="#experience" className="hover:text-champagne transition-colors">
            How it works
          </a>
          <a href="#sample" className="hover:text-champagne transition-colors">
            Sample Album
          </a>
          <a href="#features" className="hover:text-champagne transition-colors">
            Features
          </a>
          <a href="#pricing" className="hover:text-champagne transition-colors">
            Pricing
          </a>
          <Link
            href="/tourists/album"
            className="px-4 py-2 border border-current/30 rounded-full hover:border-champagne hover:text-champagne transition-colors"
          >
            View Template
          </Link>
        </div>
      </nav>

      {/* HERO */}
      <section className="relative h-[100svh] min-h-[640px] flex flex-col items-center justify-center text-center px-4 overflow-hidden">
        <div className="absolute inset-0 z-0 animate-scale-slow">
          <img src={HERO} alt="Mountain road at sunset" className="w-full h-full object-cover brightness-90" />
          <div className="absolute inset-0 bg-gradient-to-b from-ink/40 via-transparent to-ink/60" />
        </div>
        <div className="relative z-10 space-y-8 animate-reveal max-w-5xl">
          <span className="block text-white/90 text-[11px] uppercase tracking-[0.45em]">For Travelers, Friends & Families</span>
          <h1 className="font-serif text-5xl sm:text-7xl md:text-8xl lg:text-[9rem] text-white font-light italic leading-[0.95] text-balance">
            One Trip.<br />Every Camera Roll.
          </h1>
          <p className="text-white/80 max-w-xl mx-auto text-base md:text-lg font-light">
            Tourists upload, AI curates, and your journey becomes a cinematic album you'll actually look back on.
          </p>
          <div className="pt-6 flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/tourists/album"
              className="bg-white text-ink px-10 py-4 rounded-full text-[11px] uppercase tracking-[0.2em] font-medium hover:bg-champagne hover:text-white transition-all duration-500 shadow-2xl"
            >
              View Sample Trip
            </Link>
            <Link
              href="/upload"
              className="text-white px-10 py-4 rounded-full text-[11px] uppercase tracking-[0.2em] font-medium border border-white/30 backdrop-blur-md hover:bg-white/10 transition-all duration-500"
            >
              Start a Trip
            </Link>
          </div>
        </div>
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3">
          <span className="text-white/60 text-[9px] uppercase tracking-[0.4em]">Scroll</span>
          <div className="w-[1px] h-12 bg-white/40 animate-pulse-soft" />
        </div>
      </section>

      {/* PROCESS */}
      <section id="experience" className="py-24 md:py-32 px-6 md:px-10 max-w-7xl mx-auto grid md:grid-cols-2 gap-16 lg:gap-24 items-center">
        <div className="space-y-8">
          <span className="text-champagne text-[11px] uppercase tracking-[0.3em]">The Journey</span>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl leading-[1.05] text-balance">
            Built for groups,<br />
            <span className="italic text-rose">made for memories.</span>
          </h2>
          <p className="text-stone leading-relaxed max-w-md">
            Stop scrolling through 14 different group chats to find that one sunset photo. Wayfarer brings every traveler's perspective into one shared album.
          </p>
          <ul className="space-y-6 pt-4">
            {steps.map((s) => (
              <li key={s.n} className="flex gap-5 items-start border-b border-border pb-6 last:border-0">
                <span className="text-champagne font-serif italic text-2xl shrink-0">{s.n}</span>
                <div>
                  <h4 className="font-medium mb-1 text-base">{s.t}</h4>
                  <p className="text-sm text-stone">{s.d}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Phone mockup */}
        <div className="relative flex justify-center">
          <div className="w-[300px] h-[600px] bg-white rounded-[3rem] p-4 shadow-2xl border-[8px] border-ink relative overflow-hidden">
            <div className="bg-ivory h-full rounded-[2rem] overflow-hidden flex flex-col">
              <div className="pt-12 px-6 pb-4 text-center">
                <p className="font-serif italic text-lg">Japan · Spring '26</p>
                <p className="text-[10px] uppercase tracking-[0.2em] text-stone">7 travelers · 312 photos</p>
              </div>
              <div className="flex-1 px-6 grid grid-cols-2 gap-2 content-start">
                <img src={G1} alt="" className="aspect-square object-cover rounded-lg" />
                <img src={G2} alt="" className="aspect-square object-cover rounded-lg" />
                <img src={G3} alt="" className="aspect-square object-cover rounded-lg" />
                <img src={G4} alt="" className="aspect-square object-cover rounded-lg" />
              </div>
              <div className="p-6">
                <button className="w-full bg-ink text-white py-3 rounded-xl text-[10px] uppercase tracking-[0.2em]">
                  Add a Memory
                </button>
              </div>
            </div>
          </div>
          <div className="absolute -bottom-6 -right-4 lg:-right-12 bg-white p-5 shadow-xl rounded-sm border border-border hidden md:block rotate-3">
            <div className="w-28 h-28 rounded overflow-hidden">
              <img src={G5} alt="" className="w-full h-full object-cover" />
            </div>
            <p className="font-serif italic text-center text-sm mt-3">Kyoto, 7:14 AM</p>
          </div>
        </div>
      </section>

      {/* GALLERY PREVIEW */}
      <section id="sample" className="bg-white py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-6 mb-12 md:mb-16">
            <div className="space-y-4">
              <span className="text-champagne text-[11px] uppercase tracking-[0.3em]">Sample Trip</span>
              <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl leading-tight">
                Two Weeks in <span className="italic">Japan</span>
              </h2>
            </div>
            <Link
              href="/tourists/album"
              className="self-start md:self-auto text-[11px] uppercase tracking-[0.22em] border-b border-border pb-2 hover:border-champagne hover:text-champagne transition-colors"
            >
              Open the album →
            </Link>
          </div>

          <div className="grid grid-cols-12 gap-4 md:gap-6">
            <figure className="col-span-12 md:col-span-8 group relative overflow-hidden rounded-sm">
              <img src={G1} alt="" className="w-full aspect-[16/10] object-cover transition-transform duration-1000 group-hover:scale-[1.03]" />
              <figcaption className="absolute bottom-4 left-4 text-white text-[10px] uppercase tracking-[0.25em] bg-ink/40 backdrop-blur-md px-3 py-1.5 rounded-full">
                Mt. Fuji · 6:02 AM
              </figcaption>
            </figure>
            <div className="col-span-12 md:col-span-4 flex flex-col gap-4 md:gap-6">
              <img src={G6} alt="" className="w-full aspect-square object-cover rounded-sm" />
              <blockquote className="flex-1 bg-ivory p-8 flex flex-col justify-center items-center text-center rounded-sm">
                <p className="font-serif italic text-xl md:text-2xl mb-3">"Found photos I didn't know existed. Best souvenir of the trip."</p>
                <cite className="not-italic text-[10px] uppercase tracking-[0.25em] text-stone">— Maya & friends</cite>
              </blockquote>
            </div>
            <figure className="col-span-12 md:col-span-4 group overflow-hidden rounded-sm">
              <img src={G3} alt="" className="w-full aspect-[3/4] object-cover transition-transform duration-1000 group-hover:scale-[1.03]" />
            </figure>
            <figure className="col-span-12 md:col-span-8 group overflow-hidden rounded-sm">
              <img src={G4} alt="" className="w-full aspect-[16/10] object-cover transition-transform duration-1000 group-hover:scale-[1.03]" />
            </figure>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="py-24 md:py-32 px-6 md:px-10 max-w-7xl mx-auto">
        <div className="text-center mb-16 max-w-2xl mx-auto space-y-4">
          <span className="text-champagne text-[11px] uppercase tracking-[0.3em]">Everything For Travelers</span>
          <h2 className="font-serif text-4xl md:text-5xl leading-tight">
            A platform as <span className="italic">curious</span> as you are.
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-border rounded-sm overflow-hidden">
          {features.map((f) => (
            <article key={f.t} className="bg-ivory p-8 md:p-10 hover:bg-white transition-colors duration-500">
              <span className="text-champagne text-[10px] uppercase tracking-[0.3em]">{f.k}</span>
              <h3 className="font-serif text-2xl md:text-3xl mt-4 mb-3 leading-tight">{f.t}</h3>
              <p className="text-stone text-sm leading-relaxed">{f.d}</p>
            </article>
          ))}
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" className="py-24 md:py-32 px-6 md:px-10 bg-ivory">
        <div className="max-w-3xl mx-auto text-center mb-16 space-y-4">
          <span className="text-champagne text-[11px] uppercase tracking-[0.3em]">Pricing</span>
          <h2 className="font-serif text-4xl md:text-5xl leading-tight">
            Pack light, <span className="italic">remember everything.</span>
          </h2>
          <p className="text-stone text-sm">One trip, one fee. Free forever for solo travelers up to 50 photos.</p>
        </div>
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6 md:gap-8">
          {tiers.map((t) => (
            <article
              key={t.name}
              className={`relative p-10 rounded-sm flex flex-col bg-white ${
                t.featured ? "ring-1 ring-ink shadow-2xl md:-translate-y-4" : "border border-border"
              }`}
            >
              {t.featured && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-ink text-white text-[9px] uppercase tracking-[0.25em] px-3 py-1 rounded-full">
                  Most Chosen
                </span>
              )}
              <span className="text-champagne text-[10px] uppercase tracking-[0.3em]">{t.note}</span>
              <h3 className="font-serif italic text-3xl mt-2">{t.name}</h3>
              <div className="font-serif text-5xl my-8">{t.price}</div>
              <p className="text-stone text-sm leading-relaxed flex-1">{t.desc}</p>
              <button
                className={`mt-8 w-full py-3 rounded-full text-[11px] uppercase tracking-[0.2em] font-medium transition-colors ${
                  t.featured ? "bg-ink text-white hover:bg-champagne" : "border border-ink text-ink hover:bg-ink hover:text-white"
                }`}
              >
                Start Trip
              </button>
            </article>
          ))}
        </div>
      </section>

      {/* FOOTER CTA */}
      <footer className="bg-ink text-white py-28 md:py-40 px-6 md:px-8 text-center">
        <div className="max-w-3xl mx-auto space-y-10 md:space-y-12">
          <span className="text-champagne text-[11px] uppercase tracking-[0.4em]">Wayfarer</span>
          <h2 className="font-serif text-5xl md:text-7xl font-light italic leading-[1.05] text-balance">
            The trip ends.<br />The album doesn't.
          </h2>
          <p className="text-white/60 font-light text-base md:text-lg max-w-md mx-auto">
            Capture every angle of your next adventure — together.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
            <Link
              href="/upload"
              className="bg-champagne text-white px-12 py-5 rounded-full text-[11px] uppercase tracking-[0.22em] font-medium hover:scale-[1.03] transition-transform"
            >
              Create Your Trip
            </Link>
            <span className="text-white/40 text-[10px] uppercase tracking-[0.25em]">or</span>
            <Link
              href="/tourists/album"
              className="text-white px-10 py-5 text-[11px] uppercase tracking-[0.22em] font-medium border border-white/20 rounded-full hover:bg-white/5 transition-colors"
            >
              View Sample Album
            </Link>
          </div>
          <div className="pt-20 mt-10 flex flex-col sm:flex-row gap-4 justify-between items-center border-t border-white/10">
            <span className="font-serif italic text-xl">Wayfarer</span>
            <p className="text-[10px] uppercase tracking-[0.25em] text-white/30">© 2026 Wayfarer Trips</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
