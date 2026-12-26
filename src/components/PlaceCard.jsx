import { useState } from "react";

function PlaceCard({ name, time, image, placeId, delay }) {
  const [noPhoto, setNoPhoto] = useState(false);
  const query = encodeURIComponent(`${name}, Siem Reap, Cambodia`);

  return (
    <article
      className="group animate-rise overflow-hidden rounded-3xl bg-slate-900 ring-1 ring-white/10 transition duration-300 hover:ring-cyan-400/60"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="relative aspect-4/3 overflow-hidden">
        {noPhoto ? (
          <p className="grid h-full place-content-center p-4 text-center text-sm text-slate-400 break-all">
            Add a photo: public/places/{image}
          </p>
        ) : (
          <img
            src={`/places/${image}`}
            alt={name}
            loading="lazy"
            onError={() => setNoPhoto(true)}
            className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
          />
        )}
        <p className="absolute left-3 top-3 rounded-full bg-slate-950/75 px-3 py-1 text-sm tabular-nums">
          {time}
        </p>
      </div>

      <div className="flex items-center justify-between gap-3 p-4">
        <h2 className="min-w-0 text-lg font-semibold">{name}</h2>
        <a
          href={`https://www.google.com/maps/search/?api=1&query=${query}&query_place_id=${placeId}`}
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 rounded-full bg-cyan-400/10 px-4 py-2 text-sm font-medium text-cyan-300 transition hover:bg-cyan-400 hover:text-slate-950 active:scale-95"
        >
          Open Map
        </a>
      </div>
    </article>
  );
}

export default PlaceCard;