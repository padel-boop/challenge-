import Link from "next/link";
import { Space, destinations } from "@/lib/destinations";

type Props = { space: Space };

export function SpaceCard({ space }: Props) {
  const destination = destinations.find((d) => d.slug === space.destinationSlug);

  return (
    <Link href={`/spaces/${space.slug}`} className="card fade-border relative overflow-hidden group flex flex-col h-full">
      <div className="p-4 flex-1 flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-wide text-charcoal/60">Coliving space</p>
            <h3 className="text-lg font-semibold text-charcoal">{space.title}</h3>
          </div>
          <span className="rounded-full bg-sage/20 text-sage px-3 py-1 text-xs font-semibold">{space.stayLength}</span>
        </div>
        {destination && (
          <p className="text-sm text-charcoal/80">
            {destination.city}, {destination.country}
          </p>
        )}
        <p className="text-sm text-charcoal/75 leading-relaxed">
          {space.highlights[0]} · {space.highlights[1]} · {space.highlights[2]}
        </p>
        <div className="flex items-center justify-between text-sm text-charcoal mt-auto">
          <span className="font-semibold">${space.price}/mo</span>
          <span className="text-xs uppercase tracking-wide text-charcoal/60">View details</span>
        </div>
      </div>
    </Link>
  );
}

