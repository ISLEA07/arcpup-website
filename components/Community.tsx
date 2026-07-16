const links = [
  { name: "Telegram", emoji: "✈️", href: "#" },
  { name: "X (Twitter)", emoji: "𝕏", href: "#" },
  { name: "Discord", emoji: "💬", href: "#" },
  { name: "DexScreener", emoji: "📈", href: "#" },
];

export default function Community() {
  return (
    <section id="community" className="px-6 py-24">
      <div className="mx-auto max-w-4xl text-center">
        <h2 className="section-heading">
          Join the <span className="gradient-text">Pack</span>
        </h2>
        <p className="mt-4 text-white/70">
          ArcPup lives and dies by its community. Come hang out, share
          memes, and help steer the pup.
        </p>

        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {links.map((l) => (
            <a
              key={l.name}
              href={l.href}
              className="card flex flex-col items-center gap-2 px-4 py-6 transition hover:scale-105 hover:bg-white/10"
            >
              <span className="text-3xl">{l.emoji}</span>
              <span className="text-sm font-semibold">{l.name}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
