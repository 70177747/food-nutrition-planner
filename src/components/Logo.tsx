export function NutriLogo({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-label="NutriMate AI Logo">
      <rect width="48" height="48" rx="12" fill="#FAF8F2" stroke="#E7E5D8" strokeWidth="1.4" />
      {/* Bottom Warm Brown & Orange Bowl Swooshes */}
      <path
        d="M11 27C11 35 18 40 26 39C33 38.2 38 33 39 27C36.5 32.5 31 36 25 36.5C18.5 37 13.5 33 11 27Z"
        fill="#78350F"
      />
      <path
        d="M16 33C20.5 37 28.5 37.5 35.5 32.5C37.5 31 38.8 28.5 39.2 26C36.8 30.5 32 33.8 26 34.2C21.5 34.5 18.2 33.8 16 33Z"
        fill="#EA580C"
      />
      {/* Left Olive-Green Fork */}
      <path
        d="M14.5 15.5C13.8 20.5 15.5 25.5 19.5 29.2L22.5 32"
        stroke="#4D7C0F"
        strokeWidth="2.3"
        strokeLinecap="round"
      />
      <path
        d="M21 27.5L24.5 31M22.2 26.2L25.7 29.7M19.8 28.8L23.3 32.3"
        stroke="#4D7C0F"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      {/* Small Left Leaf */}
      <path d="M23.5 27C19.5 26 17.5 22.5 18.5 18.5C22.2 19.5 24 22.8 23.5 27Z" fill="#65A30D" />
      {/* Large Right Leaf */}
      <path d="M25.5 28.5C25.2 21.5 29.5 15 36.5 13.5C36.8 20.5 32.5 26.8 25.5 28.5Z" fill="#84CC16" />
      <path d="M26 28C28.5 23.5 31.5 19.5 35 16" stroke="#ECFCCB" strokeWidth="1.1" strokeLinecap="round" />
      {/* Red & Amber Nutrient Dots */}
      <circle cx="22.5" cy="14.5" r="2.1" fill="#DC2626" />
      <circle cx="26.5" cy="17.5" r="1.6" fill="#F59E0B" />
      <circle cx="24" cy="10" r="1.4" fill="#B91C1C" />
      <circle cx="21.5" cy="10.8" r="1.1" fill="#FBBF24" />
      <circle cx="24.5" cy="20.5" r="1.2" fill="#EA580C" />
    </svg>
  );
}
