export function ToranGarland() {
  const loops = [0, 1, 2, 3, 4, 5];
  return (
    <div className="w-full overflow-hidden pointer-events-none select-none">
      <svg viewBox="0 0 1200 100" className="w-full h-14 sm:h-20 drop-shadow-[0_6px_12px_rgba(0,0,0,0.45)]" preserveAspectRatio="none">
        {loops.map((i) => {
          const x0 = i * 200;
          const xMid = x0 + 100;
          const x1 = x0 + 200;
          return (
            <g key={i}>
              <path
                d={`M ${x0} 0 Q ${xMid} 68 ${x1} 0`}
                fill="none"
                stroke="#F59E0B"
                strokeWidth="5"
                strokeLinecap="round"
              />
              {/* Mango leaves */}
              {[0.25, 0.5, 0.75].map((t, idx) => {
                const lx = x0 + t * 200;
                const ly = t === 0.5 ? 36 : 26;
                return (
                  <path
                    key={idx}
                    d={`M ${lx} ${ly} Q ${lx - 8} ${ly + 16} ${lx} ${ly + 28} Q ${lx + 8} ${ly + 16} ${lx} ${ly} Z`}
                    fill="#15803D"
                    stroke="#4ADE80"
                    strokeWidth="0.7"
                  />
                );
              })}
              {/* Marigold blossoms */}
              <circle cx={x0 + 50} cy={22} r={9} fill="#FB923C" stroke="#FDE68A" strokeWidth="1.5" />
              <circle cx={xMid} cy={35} r={11} fill="#F59E0B" stroke="#FEF3C7" strokeWidth="1.5" />
              <circle cx={x0 + 150} cy={22} r={9} fill="#FB923C" stroke="#FDE68A" strokeWidth="1.5" />
              {/* Hanging bell */}
              <circle cx={xMid} cy={62} r={5} fill="#FDE68A" />
              <line x1={xMid} y1={46} x2={xMid} y2={58} stroke="#FCD34D" strokeWidth="1.5" />
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export function LotusMandala({ className = 'w-20 h-20' }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} fill="none">
      <circle cx="60" cy="60" r="54" stroke="#F59E0B" strokeWidth="1" strokeDasharray="4 4" opacity="0.65" />
      <circle cx="60" cy="60" r="40" stroke="#FDE68A" strokeWidth="1.2" opacity="0.7" />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
        <path
          key={deg}
          d="M60 18 Q68 38 60 52 Q52 38 60 18 Z"
          fill="#F59E0B"
          fillOpacity="0.28"
          stroke="#FDE68A"
          strokeWidth="1"
          transform={`rotate(${deg} 60 60)`}
        />
      ))}
      <circle cx="60" cy="60" r="8" fill="#FDE68A" />
    </svg>
  );
}
