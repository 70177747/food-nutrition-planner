export function NutriLogo({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg viewBox="0 0 44 44" fill="none" className={className} aria-label="NutriMate AI Logo">
      <rect width="44" height="44" rx="12" fill="#ECFDF5" stroke="#BBF7D0" strokeWidth="1.5" />
      <path
        d="M22 33C22 23 28 15 35 12C35 21 30 29 22 33Z"
        fill="#16A34A"
      />
      <path
        d="M22 33C22 25 16 19 9 17C9 24 14 31 22 33Z"
        fill="#22C55E"
      />
      <path
        d="M22 34V21"
        stroke="#FFFFFF"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}
