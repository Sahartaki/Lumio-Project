import { Link } from "@/i18n/navigation";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" className={`group flex items-center gap-2.5 ${className}`}>
      <svg
        width="36"
        height="36"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Teal diamond */}
        <rect
          x="7"
          y="7"
          width="22"
          height="22"
          rx="2.5"
          transform="rotate(45 18 18)"
          fill="#1D9E75"
        />
        {/* Ascending bar chart */}
        <rect x="11.5" y="19.5" width="4" height="5" rx="0.8" fill="white" />
        <rect x="16" y="16" width="4" height="8.5" rx="0.8" fill="white" />
        <rect x="20.5" y="12.5" width="4" height="12" rx="0.8" fill="white" />
      </svg>
      <span className="font-display text-2xl font-semibold tracking-tight text-ink">
        Lumio
      </span>
    </Link>
  );
}
