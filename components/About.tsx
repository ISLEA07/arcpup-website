export default function About() {
  const points = [
    {
      emoji: "🦴",
      title: "Fair Launch",
      desc: "No presale, no team allocation. Everyone gets the same starting line.",
    },
    {
      emoji: "🔒",
      title: "Liquidity Locked",
      desc: "LP tokens locked and verifiable on-chain. No rug, just runs.",
    },
    {
      emoji: "🐾",
      title: "Community Led",
      desc: "Memes, decisions, and momentum all come from the pack — that's you.",
    },
  ];

  return (
    <section id="about" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="section-heading">
            What is <span className="gradient-text">ArcPup</span>?
          </h2>
          <p className="mt-4 text-white/70">
            ArcPup is a community-first meme coin inspired by the internet's
            favorite kind of chaos: a very good dog with a very big
            personality. Built for fun, fueled by the community, and
            designed to move fast across the chain.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-3">
          {points.map((p) => (
            <div key={p.title} className="card p-6 text-center">
              <div className="text-4xl">{p.emoji}</div>
              <h3 className="mt-4 text-lg font-bold">{p.title}</h3>
              <p className="mt-2 text-sm text-white/60">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
