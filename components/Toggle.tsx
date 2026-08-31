"use client";

import { motion } from "framer-motion";

interface Props {
  checked: boolean;
  onChange: (next: boolean) => void;
  label: string;
  onIcon?: React.ReactNode;
  offIcon?: React.ReactNode;
}

export default function Toggle({ checked, onChange, label, onIcon, offIcon }: Props) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className="focus-ring relative w-14 h-8 rounded-full flex items-center px-1 transition-colors duration-300"
      style={{
        background: checked
          ? "linear-gradient(180deg, #E0B468, #C4623E)"
          : "var(--surface-strong)",
        border: "1px solid var(--border-strong)",
      }}
    >
      <motion.span
        className="flex items-center justify-center w-6 h-6 rounded-full bg-white shadow-md text-[11px]"
        animate={{ x: checked ? 24 : 0 }}
        transition={{ type: "spring", stiffness: 500, damping: 32 }}
      >
        {checked ? onIcon : offIcon}
      </motion.span>
    </button>
  );
}
