"use client";

import { useEffect, useRef, useState } from "react";
import { energies } from "@/data/energies";
import { Energy } from "@/data/questions";

interface Props {
  name: string;
  ranked: Energy[];
  scores: Record<Energy, number>;
  totalQuestions: number;
}

const CARD_W = 1080;
const CARD_H = 1350;

function wrapLines(ctx: CanvasRenderingContext2D, segments: { text: string; color: string }[], maxWidth: number) {
  // Wraps a sequence of colored word segments into lines, word by word.
  const words: { text: string; color: string }[] = [];
  segments.forEach((seg) => {
    seg.text.split(" ").forEach((w) => words.push({ text: w, color: seg.color }));
  });

  const lines: { text: string; color: string }[][] = [[]];
  let lineWidth = 0;
  words.forEach((word) => {
    const w = ctx.measureText(word.text + " ").width;
    if (lineWidth + w > maxWidth && lineWidth > 0) {
      lines.push([]);
      lineWidth = 0;
    }
    lines[lines.length - 1].push(word);
    lineWidth += w;
  });
  return lines;
}

function drawCard(
  canvas: HTMLCanvasElement,
  { name, ranked, scores, totalQuestions }: Props
) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  canvas.width = CARD_W;
  canvas.height = CARD_H;

  // Background
  const bg = ctx.createLinearGradient(0, 0, 0, CARD_H);
  bg.addColorStop(0, "#181c33");
  bg.addColorStop(1, "#14172b");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, CARD_W, CARD_H);

  const glow1 = ctx.createRadialGradient(160, 60, 0, 160, 60, 460);
  glow1.addColorStop(0, "rgba(92,122,166,0.18)");
  glow1.addColorStop(1, "rgba(92,122,166,0)");
  ctx.fillStyle = glow1;
  ctx.fillRect(0, 0, CARD_W, CARD_H);

  const glow2 = ctx.createRadialGradient(CARD_W - 120, CARD_H - 120, 0, CARD_W - 120, CARD_H - 120, 500);
  glow2.addColorStop(0, "rgba(196,98,62,0.15)");
  glow2.addColorStop(1, "rgba(196,98,62,0)");
  ctx.fillStyle = glow2;
  ctx.fillRect(0, 0, CARD_W, CARD_H);

  const M = 80;

  // Eyebrow
  ctx.fillStyle = "#D1A054";
  ctx.font = "600 26px ui-sans-serif, system-ui, sans-serif";
  ctx.textBaseline = "top";
  ctx.save();
  ctx.letterSpacing = "6px";
  ctx.fillText("ENERGY COMPASS", M, 90);
  ctx.restore();

  // Headline
  const [top, second] = ranked;
  ctx.font = "500 64px ui-serif, Georgia, serif";
  const headlineSegments = [
    { text: `${name ? `${name}, you` : "You"} lead with`, color: "#F3ECDD" },
    { text: energies[top].name, color: energies[top].hex },
    { text: scores[second] > 0 ? `and ${energies[second].name}` : "", color: energies[second].hex },
  ].filter((s) => s.text.length > 0);

  const lines = wrapLines(ctx, headlineSegments, CARD_W - M * 2);
  let y = 170;
  const lineHeight = 78;
  lines.forEach((line) => {
    let x = M;
    line.forEach((word) => {
      ctx.fillStyle = word.color;
      ctx.fillText(word.text, x, y);
      x += ctx.measureText(word.text + " ").width;
    });
    y += lineHeight;
  });

  // Compass
  const cx = CARD_W / 2;
  const cy = y + 260;
  const maxRadius = 230;
  const order: Energy[] = ["ember", "amber", "sage", "slate"];
  const angles = [-90, 0, 90, 180];
  const pointFor = (angleDeg: number, radius: number) => {
    const rad = (angleDeg * Math.PI) / 180;
    return { x: cx + radius * Math.cos(rad), y: cy + radius * Math.sin(rad) };
  };
  const normalize = (value: number) => {
    const ratio = totalQuestions > 0 ? value / totalQuestions : 0;
    return 0.35 + ratio * 0.65 * (ratio >= 0 ? 1 : 0.55);
  };

  ctx.strokeStyle = "#3A3F63";
  ctx.lineWidth = 2;
  [0.25, 0.5, 0.75, 1].forEach((lvl) => {
    ctx.beginPath();
    angles.forEach((a, i) => {
      const p = pointFor(a, lvl * maxRadius);
      if (i === 0) ctx.moveTo(p.x, p.y);
      else ctx.lineTo(p.x, p.y);
    });
    ctx.closePath();
    ctx.stroke();
  });
  angles.forEach((a) => {
    const p = pointFor(a, maxRadius);
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(p.x, p.y);
    ctx.stroke();
  });

  const dataPoints = order.map((energy, i) => {
    const r = Math.max(0, normalize(scores[energy])) * maxRadius;
    return pointFor(angles[i], r);
  });
  ctx.beginPath();
  dataPoints.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
  ctx.closePath();
  ctx.fillStyle = "#D1A05433";
  ctx.fill();
  ctx.strokeStyle = "#D1A054";
  ctx.lineWidth = 4;
  ctx.stroke();

  dataPoints.forEach((p, i) => {
    ctx.beginPath();
    ctx.arc(p.x, p.y, 10, 0, Math.PI * 2);
    ctx.fillStyle = energies[order[i]].hex;
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = "#14172B";
    ctx.stroke();
  });

  ctx.font = "600 26px ui-sans-serif, system-ui, sans-serif";
  ctx.textAlign = "center";
  order.forEach((energy, i) => {
    const p = pointFor(angles[i], maxRadius + 56);
    ctx.fillStyle = energies[energy].hex;
    ctx.fillText(energies[energy].name, p.x, p.y - 13);
  });
  ctx.textAlign = "left";

  // Bars
  let barY = cy + maxRadius + 130;
  const barX = M;
  const barMaxW = CARD_W - M * 2 - 220;
  ranked.forEach((energyKey) => {
    const value = scores[energyKey];
    const pct = Math.max(0, Math.min(1, (value + totalQuestions) / (2 * totalQuestions)));
    ctx.font = "600 28px ui-sans-serif, system-ui, sans-serif";
    ctx.fillStyle = energies[energyKey].hex;
    ctx.fillText(energies[energyKey].name, barX, barY);

    const trackX = barX + 190;
    ctx.fillStyle = "#252A47";
    ctx.beginPath();
    ctx.roundRect(trackX, barY + 4, barMaxW, 20, 10);
    ctx.fill();
    ctx.fillStyle = energies[energyKey].hex;
    ctx.beginPath();
    ctx.roundRect(trackX, barY + 4, barMaxW * pct, 20, 10);
    ctx.fill();

    ctx.font = "500 26px ui-sans-serif, system-ui, sans-serif";
    ctx.fillStyle = "#9AA0BE";
    ctx.fillText(value > 0 ? `+${value}` : `${value}`, trackX + barMaxW + 30, barY);

    barY += 66;
  });

  // Footer
  ctx.strokeStyle = "#3A3F63";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(M, CARD_H - 110);
  ctx.lineTo(CARD_W - M, CARD_H - 110);
  ctx.stroke();

  ctx.font = "400 24px ui-sans-serif, system-ui, sans-serif";
  ctx.fillStyle = "#9AA0BE";
  ctx.fillText("A 25-question forced-choice quiz, DISC-inspired", M, CARD_H - 80);
}

export default function ShareCard(props: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (canvasRef.current) drawCard(canvasRef.current, props);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [props.name, props.ranked.join(","), JSON.stringify(props.scores)]);

  function download() {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.toBlob((blob) => {
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `energy-compass-${(props.name || "result").toLowerCase().replace(/\s+/g, "-")}.png`;
      a.click();
      URL.revokeObjectURL(url);
    }, "image/png");
  }

  async function copySummary() {
    const [top, second] = props.ranked;
    const lines = props.ranked.map(
      (e) => `${energies[e].name}: ${props.scores[e] > 0 ? "+" : ""}${props.scores[e]}`
    );
    const text = `${props.name ? `${props.name} leads` : "I lead"} with ${energies[top].name}${
      props.scores[second] > 0 ? ` and ${energies[second].name}` : ""
    } on Energy Compass.\n\n${lines.join("\n")}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable — silently no-op, the download button still works.
    }
  }

  return (
    <div className="flex flex-col items-center gap-4 w-full">
      <canvas
        ref={canvasRef}
        className="w-full max-w-[280px] rounded-2xl border border-surface2 shadow-lg"
        aria-label="Shareable result card preview"
      />
      <div className="flex gap-3">
        <button
          onClick={download}
          className="focus-ring bg-amber hover:bg-amber/90 transition-colors text-dusk font-body font-semibold text-sm px-5 py-2.5 rounded-full active:scale-95 duration-150"
        >
          Download image
        </button>
        <button
          onClick={copySummary}
          className="focus-ring border border-surface2 hover:border-muted transition-colors text-parchment/90 font-body text-sm px-5 py-2.5 rounded-full active:scale-95 duration-150"
        >
          {copied ? "Copied!" : "Copy as text"}
        </button>
      </div>
    </div>
  );
}
