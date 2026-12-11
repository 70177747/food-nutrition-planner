export function NutriLogo({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-label="NutriMate AI Fresh Food Logo">
      <rect width="48" height="48" rx="12" fill="#071F19" stroke="#10B981" strokeWidth="1.6" />
      {/* Leafy Greens */}
      <path d="M12 22C9 15 14 10 20 12C19 17 16 21 12 22Z" fill="#22C55E" />
      <path d="M35 20C38 13 33 9 27 12C28 17 31 20 35 20Z" fill="#16A34A" />
      {/* Red Apple */}
      <circle cx="17" cy="24" r="6" fill="#EF4444" />
      <path d="M17 17.5V15.5" stroke="#854D0E" strokeWidth="1.6" strokeLinecap="round" />
      {/* Avocado */}
      <ellipse cx="29" cy="24" rx="5.5" ry="7" fill="#84CC16" />
      <ellipse cx="29" cy="24.5" rx="3.8" ry="5" fill="#D9F99D" />
      <circle cx="29" cy="25.5" r="2.2" fill="#78350F" />
      {/* Citrus Slice */}
      <circle cx="23" cy="15" r="4.5" fill="#F59E0B" />
      <circle cx="23" cy="15" r="3.2" fill="#FDE68A" />
      {/* Blueberries */}
      <circle cx="19" cy="33" r="2.3" fill="#3B82F6" />
      <circle cx="23.5" cy="34.5" r="2.3" fill="#2563EB" />
      <circle cx="27.5" cy="32.5" r="2.1" fill="#60A5FA" />
      {/* Bowl / Accent Curve */}
      <path d="M12 37C16 40 32 40 36 37" stroke="#34D399" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}
