"use client";

import { motion } from "framer-motion";

export default function ProgressBar({ current, total }: { current: number; total: number }) {
  const pct = Math.round((current / total) * 100);
  return (
    <div className="w-full px-1">
      <div className="flex justify-between text-xs text-muted font-body mb-2 tracking-wide uppercase">
        <span>
          Question {current} of {total}
        </span>
        <span>{pct}%</span>
      </div>
      <div className="h-2 w-full rounded-full overflow-hidden glass">
        <motion.div
          className="glossy h-full rounded-full bg-gradient-to-r from-[#e3b568] to-[#c4623e]"
          initial={false}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
    </div>
  );
}
