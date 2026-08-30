"use client";

import { motion } from "framer-motion";
import { energies } from "@/data/energies";
import { Energy } from "@/data/questions";

interface Props {
  scores: Record<Energy, number>;
  totalQuestions: number;
}

const ORDER: Energy[] = ["ember", "amber", "sage", "slate"];

// Axis angles: up, right, down, left
const ANGLES = [-90, 0, 90, 180];

function pointFor(angleDeg: number, radius: number, cx: number, cy: number) {
  const rad = (angleDeg * Math.PI) / 180;
  return { x: cx + radius * Math.cos(rad), y: cy + radius * Math.sin(rad) };
}

export default function EnergyCompass({ scores, totalQuestions }: Props) {
  const size = 320;
  const cx = size / 2;
  const cy = size / 2;
  const maxRadius = 108;

  const ringLevels = [0.25, 0.5, 0.75, 1];

  // Net score per axis ranges theoretically from -totalQuestions to +totalQuestions
  // (most = +1, least = -1 per question). Normalize to 0..1 for the chart, with
  // the resting/neutral point (score 0) sitting at 35% radius rather than the
  // center, so a perfectly average profile still reads as a shape, not a dot.
  const normalize = (value: number) => {
    const ratio = totalQuestions > 0 ? value / totalQuestions : 0; // -1..1
    return 0.35 + ratio * 0.65 * (ratio >= 0 ? 1 : 0.55);
  };

  const dataPoints = ORDER.map((energy, i) => {
    const r = Math.max(0, normalize(scores[energy])) * maxRadius;
    return pointFor(ANGLES[i], r, cx, cy);
  });

  const polygonPoints = dataPoints.map((p) => `${p.x},${p.y}`).join(" ");

  return (
    <div className="flex flex-col items-center">
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} role="img" aria-label="Energy compass chart">
        <defs>
          <radialGradient id="compass-glow" cx="50%" cy="50%" r="60%">
            <stop offset="0%" stopColor="#D1A054" stopOpacity="0.10" />
            <stop offset="100%" stopColor="#D1A054" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx={cx} cy={cy} r={maxRadius + 20} fill="url(#compass-glow)" />

        {ringLevels.map((lvl) => (
          <polygon
            key={lvl}
            points={ANGLES.map((a) => {
              const p = pointFor(a, lvl * maxRadius, cx, cy);
              return `${p.x},${p.y}`;
            }).join(" ")}
            fill="none"
            stroke="#3A3F63"
            strokeWidth={1}
          />
        ))}

        {ANGLES.map((a, i) => {
          const p = pointFor(a, maxRadius, cx, cy);
          return <line key={i} x1={cx} y1={cy} x2={p.x} y2={p.y} stroke="#3A3F63" strokeWidth={1} />;
        })}

        <motion.g
          initial={{ scale: 0.25, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
          style={{ transformOrigin: `${cx}px ${cy}px` }}
        >
          <polygon
            points={polygonPoints}
            fill="#D1A05433"
            stroke="#D1A054"
            strokeWidth={2}
            strokeLinejoin="round"
          />

          {dataPoints.map((p, i) => (
            <circle key={i} cx={p.x} cy={p.y} r={5} fill={energies[ORDER[i]].hex} stroke="#14172B" strokeWidth={1.5} />
          ))}
        </motion.g>

        {ORDER.map((energy, i) => {
          const labelPoint = pointFor(ANGLES[i], maxRadius + 28, cx, cy);
          return (
            <text
              key={energy}
              x={labelPoint.x}
              y={labelPoint.y}
              textAnchor="middle"
              dominantBaseline="middle"
              fill={energies[energy].hex}
              fontSize={13}
              fontWeight={600}
              className="font-body"
            >
              {energies[energy].name}
            </text>
          );
        })}
      </svg>
    </div>
  );
}
