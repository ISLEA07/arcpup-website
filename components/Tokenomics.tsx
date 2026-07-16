const allocation = [
  { label: "Liquidity Pool", value: 60, color: "from-pup-purple to-pup-pink" },
  { label: "Community Rewards", value: 20, color: "from-pup-pink to-pup-gold" },
  { label: "Marketing", value: 10, color: "from-pup-gold to-pup-purple" },
  { label: "Team (Locked 12mo)", value: 10, color: "from-pup-purple to-pup-gold" },
];

export default function Tokenomics() {
  return (
    <section id="tokenomics" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="section-heading">
            <span className="gradient-text">Tokenomics</span>
          </h2>
          <p className="mt-4 text-white/70">
            Simple, transparent, and built to last. No hidden mechanics.
          </p>
        </div>

        <div className="mt-14 grid gap-10 sm:grid-cols-2">
          <div className="card p-6">
            <ul className="space-y-3 text-sm text-white/70">
              <li className="flex justify-between border-b border-white/10 pb-3">
                <span>Token Name</span>
                <span className="font-semibold text-white">ArcPup</span>
              </li>
              <li className="flex justify-between border-b border-white/10 pb-3">
                <span>Ticker</span>
                <span className="font-semibold text-white">$ARCPUP</span>
              </li>
              <li className="flex justify-between border-b border-white/10 pb-3">
                <span>Total Supply</span>
                <span className="font-semibold text-white">1,000,000,000</span>
              </li>
              <li className="flex justify-between border-b border-white/10 pb-3">
                <span>Buy / Sell Tax</span>
                <span className="font-semibold text-white">0% / 0%</span>
              </li>
              <li className="flex justify-between">
                <span>Contract</span>
                <span className="font-semibold text-white">Renounced</span>
              </li>
            </ul>
          </div>

          <div className="card p-6">
            <div className="space-y-5">
              {allocation.map((a) => (
                <div key={a.label}>
                  <div className="mb-1 flex justify-between text-sm">
                    <span className="text-white/70">{a.label}</span>
                    <span className="font-semibold text-white">{a.value}%</span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-white/10">
                    <div
                      className={`h-2 rounded-full bg-gradient-to-r ${a.color}`}
                      style={{ width: `${a.value}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
