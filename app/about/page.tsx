export default function AboutPage() {
  return (
    <div className="section-shell py-12 space-y-8">
      <div className="card p-6 bg-white/90 space-y-4">
        <p className="text-xs uppercase tracking-wide text-charcoal/60">About</p>
        <h1 className="text-3xl font-semibold text-charcoal">Freedom to move. Roots when you arrive.</h1>
        <p className="text-lg text-charcoal/80 leading-relaxed">
          NomadNest exists to make global mobility feel like home. We curate design-forward coliving spaces, thoughtful community rituals, and localized support so founders, remote teams, and creators can focus on their craft.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {[
          {
            title: "Community-first",
            body: "Weekly gatherings, peer masterminds, and warm introductions before you land."
          },
          {
            title: "Productivity-ready",
            body: "Fiber internet, quiet nooks, and meeting pods that respect deep work."
          },
          {
            title: "Human support",
            body: "Arrival guides, vetted partners, and concierge help for visas, gyms, or surfboards."
          }
        ].map((item) => (
          <div key={item.title} className="card p-5 bg-white/80 space-y-2">
            <p className="text-xs uppercase tracking-wide text-charcoal/60">{item.title}</p>
            <p className="text-sm text-charcoal/80 leading-relaxed">{item.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

