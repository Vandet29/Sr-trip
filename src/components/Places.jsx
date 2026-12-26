import { places } from "../data";

function Places() {
  return (
    <section id="places" className="py-12">
      <h2 className="text-3xl font-bold mb-6">Places to visit</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {places.map(([name, text]) => (
          <article key={name} className="rounded-2xl border border-slate-800 bg-slate-900 p-5 transition hover:-translate-y-1 hover:border-cyan-400">
            <h3 className="text-lg font-semibold">{name}</h3>
            <p className="mt-2 text-slate-400">{text}</p>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${name} Siem Reap`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-block text-cyan-400"
            >
              Open map
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Places;
