"use client";

import { colorAt, labelPos, slicePath } from "@/lib/sorteador";

interface WheelProps {
  options: string[];
  rotation: number;
  spinning: boolean;
  size?: number;
}

export function Wheel({ options, rotation, spinning, size = 300 }: WheelProps) {
  const cx = size / 2;
  const cy = size / 2;
  const r = size / 2 - 4;
  const seg = options.length > 0 ? 360 / options.length : 360;

  return (
    <div className="relative" style={{ width: size, height: size }}>
      {/* Ponteiro */}
      <div className="absolute left-1/2 top-0 z-10 -translate-x-1/2 -translate-y-1">
        <div className="h-0 w-0 border-x-[12px] border-t-[20px] border-x-transparent border-t-white drop-shadow" />
      </div>

      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="drop-shadow-xl">
        <g
          style={{
            transform: `rotate(${rotation}deg)`,
            transformOrigin: "center",
            transition: spinning ? "transform 4s cubic-bezier(0.18, 0.85, 0.12, 1)" : "none",
          }}
        >
          {options.map((opt, i) => {
            const start = i * seg;
            const end = start + seg;
            const [lx, ly] = labelPos(cx, cy, r, start + seg / 2);
            return (
              <g key={i}>
                <path d={slicePath(cx, cy, r, start, end)} fill={colorAt(i)} stroke="#120f24" strokeWidth={2} />
                <text x={lx} y={ly} fill="#fff" fontSize={options.length > 8 ? 11 : 14} fontWeight={700} textAnchor="middle" dominantBaseline="middle">
                  {opt.length > 10 ? opt.slice(0, 9) + "…" : opt}
                </text>
              </g>
            );
          })}
        </g>

        {/* Cubo central */}
        <circle cx={cx} cy={cy} r={18} fill="#120f24" stroke="#fff" strokeWidth={3} />
      </svg>
    </div>
  );
}
