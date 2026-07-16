const phases = [
  {
    phase: "Phase 1",
    title: "Birth of the Pup",
    items: ["Website launch", "Fair launch on-chain", "Liquidity locked", "First 1,000 holders"],
  },
  {
    phase: "Phase 2",
    title: "Learning to Fetch",
    items: ["CEX listing tier 1", "Meme contest & giveaways", "Community DAO formation", "Merch drop"],
  },
  {
    phase: "Phase 3",
    title: "Top Dog",
    items: ["Major exchange listings", "Partnerships", "ArcPup NFT collection", "10,000+ holders"],
  },
  {
    phase: "Phase 4",
    title: "Best in Show",
    items: ["Cross-chain bridge", "Real-world charity drive", "ArcPup ecosystem apps"],
  },
];

export default function Roadmap() {
  return (
    <section id="roadmap" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="section-heading">
            <span className="gradient-text">Roadmap</span>
          </h2>
          <p className="mt-4 text-white/70">
            No promises on price. Just a plan for building something the
            community actually wants to stick around for.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {phases.map((p, i) => (
            <div key={p.phase} className="card relative p-6">
              <span className="text-xs font-bold uppercase tracking-widest text-pup-gold">
                {p.phase}
              </span>
              <h3 className="mt-2 text-lg font-bold">{p.title}</h3>
              <ul className="mt-4 space-y-2 text-sm text-white/60">
                {p.items.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-1 text-pup-pink">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
