import { useState } from "react";
import Hero from "./components/Hero";
import PlaceCard from "./components/PlaceCard";
import FilterButtons from "./components/FilterButtons";
import { places } from "./data";

const categories = [
  ["visit", "Place to visit"],
  ["food", "Cafe and food"],
];

const days = ["All", "Day 1", "Day 2", "Day 3"].map((day) => [day, day]);

function App() {
  const [category, setCategory] = useState("visit");
  const [day, setDay] = useState("All");

  const shown = places.filter(
    (place) =>
      place.category === category &&
      (day === "All" || place.time.startsWith(`${day},`))
  );

  return (
    <>
      <Hero />
      <main className="max-w-5xl mx-auto px-4 py-10">
        <div className="text-lg border-b border-slate-800 mb-4 [&>div]:justify-center">
          <FilterButtons label="Category" options={categories} value={category} onChange={setCategory} />
        </div>
        <FilterButtons label="Day" options={days} value={day} onChange={setDay} />

        {shown.length === 0 && (
          <p className="text-slate-400">Nothing added for {day} yet.</p>
        )}

        <div className="mt-6 grid items-start gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((place) => (
            <PlaceCard key={place.name} {...place} />
          ))}
        </div>
      </main>
    </>
  );
}

export default App;
