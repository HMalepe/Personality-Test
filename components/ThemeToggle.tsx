"use client";

import { useEffect, useState } from "react";
import Toggle from "./Toggle";
import { SunIcon, MoonIcon } from "./icons";

export default function ThemeToggle() {
  const [isLight, setIsLight] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("energy-compass-theme");
    setIsLight(stored === "light");
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    document.documentElement.setAttribute("data-theme", isLight ? "light" : "dark");
    localStorage.setItem("energy-compass-theme", isLight ? "light" : "dark");
  }, [isLight, mounted]);

  if (!mounted) return <div className="w-14 h-8" aria-hidden />;

  return (
    <Toggle
      checked={isLight}
      onChange={setIsLight}
      label="Toggle light or dark theme"
      onIcon={<SunIcon className="text-amber" />}
      offIcon={<MoonIcon className="text-slate" />}
    />
  );
}
