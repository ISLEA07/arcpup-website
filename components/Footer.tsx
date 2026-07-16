export default function Footer() {
  return (
    <footer className="border-t border-white/10 px-6 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-sm text-white/50 sm:flex-row">
        <div className="flex items-center gap-2">
          <span>🐶</span>
          <span>ArcPup © {new Date().getFullYear()}</span>
        </div>
        <p className="text-center text-xs text-white/40 sm:text-right">
          $ARCPUP is a meme coin with no intrinsic value or expectation of
          financial return. Not financial advice. DYOR.
        </p>
      </div>
    </footer>
  );
}
