export function NutriLogo({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-label="NutriPlan AI Logo">
      <rect width="40" height="40" rx="10" fill="#064E3B" />
      <path
        d="M27.5 11.5C21 11.5 14.5 16 14.5 23.5C14.5 26 15.8 28 18 29C25.5 29 29.5 22.5 29.5 15.5C29.5 13.5 28.8 12.2 27.5 11.5Z"
        fill="#10B981"
        stroke="#FFFFFF"
        strokeWidth="1.8"
      />
      <path
        d="M12.5 29.5C14.5 25 18.5 20.5 24 17.5"
        stroke="#FFFFFF"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="13" cy="13" r="2.2" fill="#A7F3D0" />
    </svg>
  );
}
