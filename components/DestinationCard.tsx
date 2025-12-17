import Link from "next/link";
import { Destination } from "@/lib/destinations";

type Props = {
  destination: Destination;
};

export function DestinationCard({ destination }: Props) {
  return (
    <div className="card p-4 flex flex-col gap-3 hover:-translate-y-1 transition-transform duration-200">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-wide text-charcoal/60">City</p>
          <h3 className="text-lg font-semibold text-charcoal">
            {destination.city}, {destination.country}
          </h3>
        </div>
        <span className="rounded-full bg-sage/20 text-sage px-3 py-1 text-xs font-semibold">Wi-Fi {destination.wifi}</span>
      </div>
      <p className="text-sm text-charcoal/80">{destination.blurb}</p>
      <div className="flex items-center justify-between text-sm text-charcoal">
        <div>
          <p className="text-xs uppercase tracking-wide text-charcoal/60">Avg. monthly</p>
          <p className="font-semibold">${destination.avgPrice}</p>
        </div>
        <Link
          href="/spaces"
          className="rounded-full bg-charcoal text-white px-3 py-2 text-xs font-semibold hover:bg-charcoal/90"
        >
          View spaces
        </Link>
      </div>
    </div>
  );
}

