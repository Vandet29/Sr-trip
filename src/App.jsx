import { useState } from "react";
import Hero from "./components/Hero";
import PlaceCard from "./components/PlaceCard";
import FilterButtons from "./components/FilterButtons";
import ThemeToggle from "./components/ThemeToggle";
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
      <Hero>
        <FilterButtons label="Category" options={categories} value={category} onChange={setCategory} />
        <FilterButtons label="Day" options={days} value={day} onChange={setDay} />
      </Hero>
      <ThemeToggle />

      <main className="max-w-5xl mx-auto px-4 pt-4 pb-12">
        {shown.length === 0 && (
          <p className="animate-rise text-center text-slate-400">Nothing added for {day} yet.</p>
        )}

        <div key={`${category}-${day}`} className="grid items-start gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((place, i) => (
            <PlaceCard key={place.name} {...place} delay={Math.min(i, 5) * 80} />
          ))}
        </div>
      </main>
    </>
  );
}

export default App;