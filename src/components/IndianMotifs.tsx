export function BuntingFlags() {
  const colors = ['#FB7185', '#FBBF24', '#38BDF8', '#34D399', '#A78BFA', '#FB923C'];
  return (
    <div className="w-full overflow-hidden pointer-events-none select-none">
      <svg viewBox="0 0 1200 72" className="w-full h-12 sm:h-16" preserveAspectRatio="none">
        <path d="M0 8 Q300 28 600 8 T1200 8" fill="none" stroke="#F59E0B" strokeWidth="3" />
        {Array.from({ length: 18 }).map((_, i) => {
          const x = i * 66 + 10;
          const color = colors[i % colors.length];
          return (
            <polygon
              key={i}
              points={`${x},12 ${x + 48},12 ${x + 24},56`}
              fill={color}
              opacity="0.9"
            />
          );
        })}
      </svg>
    </div>
  );
}

export function BalloonCluster({ className = 'w-28 h-36' }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 150" className={className} fill="none">
      {/* Strings */}
      <path d="M35 82 Q40 110 56 144" stroke="#94A3B8" strokeWidth="1.5" />
      <path d="M64 68 Q62 104 56 144" stroke="#94A3B8" strokeWidth="1.5" />
      <path d="M90 84 Q78 112 56 144" stroke="#94A3B8" strokeWidth="1.5" />
      {/* Coral Balloon */}
      <ellipse cx="35" cy="54" rx="22" ry="27" fill="#FB7185" />
      <ellipse cx="28" cy="44" rx="5" ry="9" fill="white" opacity="0.35" />
      {/* Sunshine Balloon */}
      <ellipse cx="64" cy="40" rx="24" ry="29" fill="#FBBF24" />
      <ellipse cx="56" cy="30" rx="5" ry="10" fill="white" opacity="0.4" />
      {/* Teal Balloon */}
      <ellipse cx="90" cy="56" rx="21" ry="26" fill="#2DD4BF" />
      <ellipse cx="83" cy="46" rx="4.5" ry="8" fill="white" opacity="0.35" />
    </svg>
  );
}

export function ConfettiDots() {
  const dots = [
    { cx: '8%', cy: '18%', c: '#FB7185', s: 'w-3 h-3' },
    { cx: '18%', cy: '72%', c: '#38BDF8', s: 'w-4 h-4' },
    { cx: '86%', cy: '22%', c: '#FBBF24', s: 'w-3.5 h-3.5' },
    { cx: '92%', cy: '68%', c: '#34D399', s: 'w-3 h-3' },
    { cx: '78%', cy: '84%', c: '#A78BFA', s: 'w-2.5 h-2.5' },
    { cx: '14%', cy: '44%', c: '#FB923C', s: 'w-2.5 h-2.5' },
  ];
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {dots.map((d, i) => (
        <span
          key={i}
          style={{ left: d.cx, top: d.cy, backgroundColor: d.c }}
          className={`absolute rounded-full opacity-70 animate-pulse ${d.s}`}
        />
      ))}
    </div>
  );
}
