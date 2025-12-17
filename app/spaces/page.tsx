"use client";

import { useMemo, useState } from "react";
import { SpaceCard } from "@/components/SpaceCard";
import { destinations, spaces } from "@/lib/destinations";

const priceOptions = ["Any", "Under $900", "$900 - $1300", "$1300+"];
const stayOptions = ["Any", "1-2 months", "3-6 months"];

export default function SpacesPage() {
  const [location, setLocation] = useState("Any");
  const [price, setPrice] = useState("Any");
  const [stay, setStay] = useState("Any");

  const filteredSpaces = useMemo(() => {
    return spaces.filter((space) => {
      const destination = destinations.find((d) => d.slug === space.destinationSlug);
      const matchesLocation = location === "Any" || destination?.city === location;
      const matchesStay = stay === "Any" || space.stayLength.toLowerCase().includes(stay.split(" ")[0]);
      const matchesPrice =
        price === "Any" ||
        (price === "Under $900" && space.price < 900) ||
        (price === "$900 - $1300" && space.price >= 900 && space.price <= 1300) ||
        (price === "$1300+" && space.price > 1300);
      return matchesLocation && matchesStay && matchesPrice;
    });
  }, [location, price, stay]);

  return (
    <div className="section-shell py-10 space-y-8">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-xs uppercase tracking-wide text-charcoal/60">Residences</p>
          <h1 className="text-3xl font-semibold text-charcoal">Design-forward coliving buildings worldwide</h1>
          <p className="text-sm text-charcoal/70">Student-residence energy, premium finishes, no leases—filters are UI-only for the demo.</p>
        </div>
      </div>

      <div className="card p-4 bg-white/80">
        <div className="grid gap-3 md:grid-cols-3">
          <FilterSelect label="Location" value={location} onChange={setLocation} options={["Any", ...destinations.map((d) => d.city)]} />
          <FilterSelect label="Price" value={price} onChange={setPrice} options={priceOptions} />
          <FilterSelect label="Stay length" value={stay} onChange={setStay} options={stayOptions} />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filteredSpaces.map((space) => (
          <SpaceCard key={space.slug} space={space} />
        ))}
        {filteredSpaces.length === 0 && (
          <div className="card p-6 text-center text-sm text-charcoal/70">No spaces match these filters yet.</div>
        )}
      </div>
    </div>
  );
}

type FilterProps = {
  label: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
};

function FilterSelect({ label, value, options, onChange }: FilterProps) {
  return (
    <label className="flex flex-col gap-2 text-sm text-charcoal">
      <span className="text-xs uppercase tracking-wide text-charcoal/60">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="rounded-xl border border-sand bg-white px-3 py-2 focus:outline-none focus:ring-2 focus:ring-accent/60"
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  );
}

