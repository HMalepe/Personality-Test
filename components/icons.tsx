import { Energy } from "@/data/questions";

type IconProps = { className?: string; size?: number };

export function SunIcon({ className, size = 14 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
      <circle cx="12" cy="12" r="4.5" fill="currentColor" />
      <g stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <path d="M12 2v2.5M12 19.5V22M4.2 4.2l1.8 1.8M18 18l1.8 1.8M2 12h2.5M19.5 12H22M4.2 19.8l1.8-1.8M18 6l1.8-1.8" />
      </g>
    </svg>
  );
}

export function MoonIcon({ className, size = 14 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
      <path
        d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function ChevronLeftIcon({ className, size = 20 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
      <path d="M15 5l-7 7 7 7" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ChevronRightIcon({ className, size = 20 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
      <path d="M9 5l7 7-7 7" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function FlameIcon({ className, size = 18 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
      <path
        d="M12 2c1 3-3 4-3 8a3 3 0 1 0 6 0c0-1-.5-1.7-1-2 .8 3-1 4-2 4a2 2 0 0 1-2-2c0-3 3-4 2-8Z"
        fill="currentColor"
      />
    </svg>
  );
}

function SparkleIcon({ className, size = 18 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
      <path
        d="M12 2.5c.6 3.6 2 5.4 5.9 6C13.9 9.1 12.6 11 12 14.5c-.6-3.6-2-5.4-5.9-6 3.9-.6 5.3-2.4 5.9-6Z"
        fill="currentColor"
      />
      <path d="M18.5 15c.3 1.9 1 2.6 2.9 3-1.9.4-2.6 1.1-2.9 3-.3-1.9-1-2.6-2.9-3 1.9-.4 2.6-1.1 2.9-3Z" fill="currentColor" />
    </svg>
  );
}

function LeafIcon({ className, size = 18 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
      <path
        d="M20 4C10 4 4 10 4 18v2h2c8 0 14-6 14-14V4Z"
        fill="currentColor"
      />
      <path d="M6 20c3-6 8-10 13.5-14" stroke="var(--bg-1)" strokeOpacity="0.35" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

function CompassIcon({ className, size = 18 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8" />
      <path d="M15.5 8.5 13 13l-4.5 2.5L11 11l4.5-2.5Z" fill="currentColor" />
    </svg>
  );
}

export function EnergyIcon({ energy, className, size = 18 }: { energy: Energy } & IconProps) {
  switch (energy) {
    case "ember":
      return <FlameIcon className={className} size={size} />;
    case "amber":
      return <SparkleIcon className={className} size={size} />;
    case "sage":
      return <LeafIcon className={className} size={size} />;
    case "slate":
      return <CompassIcon className={className} size={size} />;
  }
}
