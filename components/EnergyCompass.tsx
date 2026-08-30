"use client";

import { energies } from "@/data/energies";
import { Energy } from "@/data/questions";

interface Props {
  scores: Record<Energy, number>;
  max: number;
}

const ORDER: Energy[] = ["ember", "amber", "sage", "slate"];

// Axis angles: up, right, down, left
const ANGLES = [-90, 0, 90, 180];

function pointFor(angleDeg: number, radius: number, cx: number, cy: number) {
  const rad = (angleDeg * Math.PI) / 180;
  return { x: cx + radius * Math.cos(rad), y: cy + radius * Math.sin(rad) };
}

export default function EnergyCompass({ scores, max }: Props) {
  const size = 320;
  const cx = size / 2;
  const cy = size / 2;
  const maxRadius = 110;

  const ringLevels = [0.25, 0.5, 0.75, 1];

  const dataPoints = ORDER.map((energy, i) => {
    const value = max > 0 ? scores[energy] / max : 0;
    const r = value * maxRadius;
    return pointFor(ANGLES[i], r, cx, cy);
  });

  const polygonPoints = dataPoints.map((p) => `${p.x},${p.y}`).join(" ");

  return (
    <div className="flex flex-col items-center">
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} role="img" aria-label="Energy compass chart">
        {/* rings */}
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

        {/* axis lines */}
        {ANGLES.map((a, i) => {
          const p = pointFor(a, maxRadius, cx, cy);
          return (
            <line
              key={i}
              x1={cx}
              y1={cy}
              x2={p.x}
              y2={p.y}
              stroke="#3A3F63"
              strokeWidth={1}
            />
          );
        })}

        {/* data polygon */}
        <polygon
          points={polygonPoints}
          fill="#D1A05433"
          stroke="#D1A054"
          strokeWidth={2}
          strokeLinejoin="round"
        />

        {/* data points */}
        {dataPoints.map((p, i) => (
          <circle
            key={i}
            cx={p.x}
            cy={p.y}
            r={5}
            fill={energies[ORDER[i]].hex}
            stroke="#14172B"
            strokeWidth={1.5}
          />
        ))}

        {/* labels */}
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
