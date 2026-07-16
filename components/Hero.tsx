export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden px-6 pb-24 pt-20 sm:pt-28">
      <div className="mx-auto flex max-w-6xl flex-col items-center text-center">
        <span className="mb-6 rounded-full border border-white/10 bg-white/5 px-4 py-1 text-xs font-medium text-white/70">
          🚀 Now live on-chain — community owned
        </span>

        <h1 className="section-heading text-5xl sm:text-7xl">
          Meet <span className="gradient-text">ArcPup</span>
        </h1>

        <p className="mt-6 max-w-2xl text-lg text-white/70">
          The loyalest dog on the chain. No VCs, no team unlocks, no bark
          bigger than its bite — just a fair-launch meme coin built by
          degens, for degens.
        </p>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <a
            href="#community"
            className="rounded-full bg-gradient-to-r from-pup-gold via-pup-pink to-pup-purple px-8 py-3 font-bold text-pup-bg shadow-xl shadow-pup-pink/20 transition hover:scale-105"
          >
            Buy $ARCPUP
          </a>
          <a
            href="#tokenomics"
            className="rounded-full border border-white/20 px-8 py-3 font-semibold text-white/90 transition hover:bg-white/10"
          >
            View Tokenomics
          </a>
        </div>

        <div className="mt-16 animate-float text-8xl sm:text-9xl">🐕</div>

        <div className="mt-16 grid w-full grid-cols-2 gap-4 sm:grid-cols-4">
          {[
            { label: "Holders", value: "12,400+" },
            { label: "Liquidity Locked", value: "100%" },
            { label: "Tax", value: "0/0" },
            { label: "Supply", value: "1B $ARCPUP" },
          ].map((stat) => (
            <div key={stat.label} className="card px-4 py-5">
              <div className="text-xl font-extrabold gradient-text">
                {stat.value}
              </div>
              <div className="mt-1 text-xs text-white/50">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
