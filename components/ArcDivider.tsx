export default function ArcDivider({ flip = false }: { flip?: boolean }) {
  return (
    <div
      aria-hidden="true"
      className={`relative h-16 w-full overflow-hidden ${flip ? "rotate-180" : ""}`}
    >
      <svg
        viewBox="0 0 400 60"
        preserveAspectRatio="none"
        className="h-full w-full"
      >
        <polyline
          points="0,30 40,10 80,50 120,10 160,50 200,10 240,50 280,10 320,50 360,10 400,30"
          fill="none"
          stroke="url(#arcGradient)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray="900"
          strokeDashoffset="900"
          className="animate-dash-draw"
        />
        <defs>
          <linearGradient id="arcGradient" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#7C5CFC" />
            <stop offset="50%" stopColor="#4CE0D2" />
            <stop offset="100%" stopColor="#FF4FA3" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}
