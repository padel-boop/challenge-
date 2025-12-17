import { Button } from "@/components/Button";
import { DestinationCard } from "@/components/DestinationCard";
import { SpaceCard } from "@/components/SpaceCard";
import { destinations, howItWorks, spaces } from "@/lib/destinations";

export default function HomePage() {
  const featured = destinations.slice(0, 6);
  const highlightSpaces = spaces.slice(0, 3);

  return (
    <>
      <section className="section-shell py-12 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-[1.1fr,0.9fr] items-center">
          <div className="flex flex-col gap-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/80 border border-sand px-3 py-2 text-xs font-semibold text-charcoal w-fit">
              Curated homes for remote teams & founders
            </div>
            <h1 className="text-4xl sm:text-5xl font-semibold leading-tight text-charcoal">
              Live Anywhere. <br className="hidden sm:block" />
              Belong Everywhere.
            </h1>
            <p className="text-lg text-charcoal/80 leading-relaxed">
              NomadNest curates modern coliving residences—think beautiful student-style housing for founders and remote teams—with fiber internet, global community, and turnkey comfort in the world&apos;s best hubs.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button href="/spaces">Explore Coliving Spaces</Button>
              <Button href="/join" variant="ghost">
                Request to Join
              </Button>
            </div>
            <div className="flex items-center gap-4 text-sm text-charcoal/80">
              <div className="h-10 w-10 rounded-full bg-accent/15 flex items-center justify-center text-accent font-semibold">9</div>
              <div>
                <p className="font-semibold text-charcoal">Curated hubs live</p>
                <p className="text-xs text-charcoal/70">From Bali to Barcelona, with more on the way.</p>
              </div>
            </div>
          </div>
          <div className="card p-6 bg-white/90 flex flex-col gap-4">
            <h2 className="text-sm uppercase tracking-wide text-charcoal/60">Signature stays</h2>
            <p className="text-sm text-charcoal/75">
              Arrive to turnkey, design-forward homes with fiber internet, community rituals, and local hosts ready to plug you in.
            </p>
            <div className="grid gap-3 sm:grid-cols-2">
              {highlightSpaces.map((space) => (
                <SpaceCard key={space.slug} space={space} />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-shell py-12 sm:py-16 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-semibold text-charcoal">Featured destinations</h2>
            <p className="text-sm text-charcoal/70">Premium hubs with ready-to-move coliving.</p>
          </div>
          <Button href="/spaces" variant="ghost">
            See all spaces
          </Button>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((destination) => (
            <DestinationCard key={destination.slug} destination={destination} />
          ))}
        </div>
      </section>

      <section className="section-shell py-12 sm:py-16 space-y-6">
        <div className="card p-6 bg-charcoal text-white">
          <div className="grid gap-6 md:grid-cols-4 items-center">
            <div className="md:col-span-1">
              <h2 className="text-2xl font-semibold">How it works</h2>
              <p className="text-sm text-white/70 mt-2">From discovery to move-in, we keep it seamless.</p>
            </div>
            <div className="md:col-span-3 grid gap-4 sm:grid-cols-3">
              {howItWorks.map((step) => (
                <div key={step.title} className="rounded-xl bg-white/5 border border-white/10 p-4">
                  <p className="text-xs uppercase tracking-wide text-white/60 mb-2">{step.title}</p>
                  <p className="text-sm text-white/90 leading-relaxed">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-shell py-12 sm:py-16 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-semibold text-charcoal">Popular stays</h2>
            <p className="text-sm text-charcoal/70">Handpicked homes with lively community programs.</p>
          </div>
          <Button href="/spaces" variant="ghost">
            Browse all
          </Button>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {highlightSpaces.map((space) => (
            <SpaceCard key={space.slug} space={space} />
          ))}
        </div>
      </section>
    </>
  );
}

