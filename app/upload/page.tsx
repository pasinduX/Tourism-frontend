import Link from "next/link";

export default function UploadPage() {
  return (
    <main className="min-h-screen bg-slate-50 px-6 py-24 text-slate-900 md:px-10">
      <div className="mx-auto max-w-4xl rounded-[2rem] bg-white p-10 shadow-2xl ring-1 ring-slate-200">
        <div className="space-y-6 text-center">
          <span className="text-sm uppercase tracking-[0.35em] text-sky-700">Start a Trip</span>
          <h1 className="text-4xl font-semibold text-slate-950">Launch your group travel album.</h1>
          <p className="mx-auto max-w-2xl text-slate-600">
            Create a shared trip, invite travellers, and let everyone upload their best photos. BlueTrek builds the story for you automatically.
          </p>
        </div>

        <section className="mt-12 grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl bg-sky-50 p-8">
            <h2 className="text-xl font-semibold text-slate-950">Create a group link</h2>
            <p className="mt-3 text-slate-600">A single trip page for your whole crew, with one upload link for every traveler.</p>
          </div>
          <div className="rounded-3xl bg-emerald-50 p-8">
            <h2 className="text-xl font-semibold text-slate-950">Invite your friends</h2>
            <p className="mt-3 text-slate-600">Invite your travel companions and see new photos arrive live as the trip unfolds.</p>
          </div>
        </section>

        <div className="mt-12 rounded-3xl border border-slate-200 bg-slate-50 p-8">
          <h2 className="text-xl font-semibold text-slate-950">Ready to start?</h2>
          <p className="mt-3 text-slate-600">Enter your trip name and destination to begin. You can always edit details later.</p>
          <form className="mt-8 grid gap-4 sm:grid-cols-2">
            <label className="space-y-2 text-sm text-slate-700">
              Trip name
              <input className="w-full rounded-3xl border border-slate-300 bg-white px-5 py-3 outline-none focus:border-sky-500" placeholder="Japan Spring 2026" />
            </label>
            <label className="space-y-2 text-sm text-slate-700">
              Destination
              <input className="w-full rounded-3xl border border-slate-300 bg-white px-5 py-3 outline-none focus:border-sky-500" placeholder="Tokyo • Kyoto • Hakone" />
            </label>
          </form>
          <button className="mt-8 inline-flex items-center justify-center rounded-full bg-sky-700 px-8 py-4 text-sm font-semibold text-white hover:bg-sky-800 transition">
            Create trip page
          </button>
        </div>

        <div className="mt-10 text-center text-sm text-slate-500">
          <p>Already have a trip link?</p>
          <Link href="/tourists/album" className="text-sky-700 hover:text-sky-900">
            View the sample album instead.
          </Link>
        </div>
      </div>
    </main>
  );
}
