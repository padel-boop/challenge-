import { Destination } from "@/lib/destinations";

type Props = {
  destination: Destination;
};

export function LocationMarker({ destination }: Props) {
  return (
    <div className="flex items-center gap-3 p-3 rounded-xl border border-sand bg-white/80 shadow-sm">
      <div className="h-10 w-10 rounded-full bg-accent/15 flex items-center justify-center text-accent font-semibold">
        {destination.city.slice(0, 1)}
      </div>
      <div className="flex flex-col">
        <span className="font-semibold text-charcoal">
          {destination.city}, {destination.country}
        </span>
        <span className="text-xs text-charcoal/70">
          ${destination.avgPrice} · Wi-Fi {destination.wifi}
        </span>
      </div>
    </div>
  );
}

