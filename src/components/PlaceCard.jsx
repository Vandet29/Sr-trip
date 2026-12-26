import { useState } from "react";

function PlaceCard({ name, time, image, placeId }) {
  const [noPhoto, setNoPhoto] = useState(false);
  const query = encodeURIComponent(`${name}, Siem Reap, Cambodia`);

  return (
    <article className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900">
      {noPhoto ? (
        <p className="aspect-video grid place-content-center p-4 text-center text-sm text-slate-400 break-all">
          Add a photo: public/places/{image}
        </p>
      ) : (
        <img
          src={`/places/${image}`}
          alt={name}
          loading="lazy"
          onError={() => setNoPhoto(true)}
          className="aspect-video w-full object-cover"
        />
      )}

      <div className="p-5">
        <p className="text-cyan-400">{time}</p>
        <h2 className="mt-1 text-xl font-semibold">{name}</h2>

        <a
          href={`https://www.google.com/maps/search/?api=1&query=${query}&query_place_id=${placeId}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-block rounded-lg border border-cyan-500 px-4 py-2 text-sm text-cyan-400 hover:bg-cyan-500 hover:text-slate-950"
        >
          Open Map
        </a>
      </div>
    </article>
  );
}

export default PlaceCard;
