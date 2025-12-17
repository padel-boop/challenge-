import Link from "next/link";
import { notFound } from "next/navigation";
import { Button } from "@/components/Button";
import { destinations, spaces } from "@/lib/destinations";

type Props = { params: { slug: string } };

export default function SpaceDetailPage({ params }: Props) {
  const space = spaces.find((s) => s.slug === params.slug);
  if (!space) return notFound();

  const destination = destinations.find((d) => d.slug === space.destinationSlug);

  return (
    <div className="section-shell py-10 space-y-8">
      <div className="grid gap-8 lg:grid-cols-[1.2fr,0.8fr]">
        <div className="card overflow-hidden bg-white/90 p-5 space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-wide text-charcoal/60">Coliving space</p>
              <h1 className="text-3xl font-semibold text-charcoal">{space.title}</h1>
              {destination && (
                <p className="text-sm text-charcoal/70">
                  {destination.city}, {destination.country}
                </p>
              )}
            </div>
            <span className="rounded-full bg-sage/20 text-sage px-3 py-1 text-xs font-semibold">{space.stayLength}</span>
          </div>
          <p className="text-sm text-charcoal/80 leading-relaxed">
            Crafted for builders and creatives who value community, fast internet, and design. Each stay includes weekly programming,
            neighborhood guides, and a concierge that helps you land softly.
          </p>
          <div className="grid sm:grid-cols-2 gap-4">
            <InfoCard title="Amenities" items={space.amenities} />
            <InfoCard title="Community highlights" items={space.highlights} />
          </div>
        </div>

        <div className="space-y-4">
          <div className="card p-5 bg-white/90 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-wide text-charcoal/60">From</p>
                <p className="text-2xl font-semibold text-charcoal">${space.price}/month</p>
              </div>
              <span className="rounded-full bg-accent/10 text-accent px-3 py-1 text-xs font-semibold">Flexible stays</span>
            </div>
            <Button href="/join" className="w-full justify-center">
              Request to Join
            </Button>
            <p className="text-xs text-charcoal/70">
              UI-only demo. Submit your email on Join to get updates about waitlists and availability.
            </p>
          </div>

          <div className="card p-5 bg-white/90 space-y-3">
            <h3 className="text-lg font-semibold text-charcoal">Neighborhood intel</h3>
            <ul className="list-disc list-inside text-sm text-charcoal/80 space-y-1">
              <li>5 min walk to cafés and coworking</li>
              <li>Community dinners twice a week</li>
              <li>Arrival concierge with airport pickup options</li>
            </ul>
            <Link href="/spaces" className="text-sm font-semibold text-accent hover:text-charcoal">
              Back to all spaces
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

function InfoCard({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="rounded-xl border border-sand bg-white/70 p-4">
      <p className="text-xs uppercase tracking-wide text-charcoal/60 mb-2">{title}</p>
      <ul className="space-y-1 text-sm text-charcoal/80">
        {items.map((item) => (
          <li key={item}>• {item}</li>
        ))}
      </ul>
    </div>
  );
}

