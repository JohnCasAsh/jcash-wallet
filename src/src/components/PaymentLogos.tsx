// Real payment service logos as SVG components

// QR PH Logo (InstaPay/PESONet)
export function QRPHLogo({ className = "w-full h-full" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="120" height="120" rx="20" fill="#1E40AF"/>
      <rect x="30" y="30" width="25" height="25" rx="3" fill="white"/>
      <rect x="65" y="30" width="25" height="25" rx="3" fill="white"/>
      <rect x="30" y="65" width="25" height="25" rx="3" fill="white"/>
      <rect x="35" y="35" width="15" height="15" rx="2" fill="#1E40AF"/>
      <rect x="70" y="35" width="15" height="15" rx="2" fill="#1E40AF"/>
      <rect x="35" y="70" width="15" height="15" rx="2" fill="#1E40AF"/>
      <rect x="65" y="65" width="8" height="8" rx="1" fill="white"/>
      <rect x="75" y="65" width="8" height="8" rx="1" fill="white"/>
      <rect x="85" y="65" width="8" height="8" rx="1" fill="white"/>
      <rect x="65" y="75" width="8" height="8" rx="1" fill="white"/>
      <rect x="75" y="75" width="8" height="8" rx="1" fill="white"/>
      <rect x="85" y="85" width="8" height="8" rx="1" fill="white"/>
    </svg>
  );
}

// Shopee Logo
export function ShopeeLogo({ className = "w-full h-full" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="120" height="120" rx="20" fill="#EE4D2D"/>
      <path d="M60 30L45 50H55V75H65V50H75L60 30Z" fill="white"/>
      <path d="M40 80H80V85H40V80Z" fill="white"/>
      <circle cx="50" cy="87" r="3" fill="white"/>
      <circle cx="70" cy="87" r="3" fill="white"/>
    </svg>
  );
}

// Lazada Logo
export function LazadaLogo({ className = "w-full h-full" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="120" height="120" rx="20" fill="#0F156D"/>
      <path d="M35 45L60 30L85 45V75L60 90L35 75V45Z" fill="#FF6000"/>
      <path d="M45 60L60 52L75 60L60 68L45 60Z" fill="white"/>
    </svg>
  );
}

// Grab Logo
export function GrabLogo({ className = "w-full h-full" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="120" height="120" rx="20" fill="#00B14F"/>
      <circle cx="60" cy="50" r="15" fill="white"/>
      <path d="M45 65C45 65 50 75 60 75C70 75 75 65 75 65" stroke="white" strokeWidth="8" strokeLinecap="round"/>
    </svg>
  );
}

// FoodPanda Logo
export function FoodPandaLogo({ className = "w-full h-full" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="120" height="120" rx="20" fill="#E21B70"/>
      <circle cx="50" cy="50" r="8" fill="white"/>
      <circle cx="70" cy="50" r="8" fill="white"/>
      <circle cx="45" cy="48" r="3" fill="#E21B70"/>
      <circle cx="65" cy="48" r="3" fill="#E21B70"/>
      <path d="M45 65C45 65 50 72 60 72C70 72 75 65 75 65" stroke="white" strokeWidth="5" strokeLinecap="round"/>
      <path d="M35 38C35 38 38 30 45 30" stroke="white" strokeWidth="4" strokeLinecap="round"/>
      <path d="M85 38C85 38 82 30 75 30" stroke="white" strokeWidth="4" strokeLinecap="round"/>
    </svg>
  );
}

export function PayPalLogo({ className = "w-full h-full" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="120" height="120" rx="20" fill="#003087"/>
      <path d="M50 35H60C68.2843 35 75 41.7157 75 50C75 58.2843 68.2843 65 60 65H50L45 85H35L40 65L45 35H50Z" fill="#009CDE"/>
      <path d="M55 45H65C69.4183 45 73 48.5817 73 53C73 57.4183 69.4183 61 65 61H55L52 75H45L48 61L51 45H55Z" fill="#012169"/>
    </svg>
  );
}

export function BitcoinLogo({ className = "w-full h-full" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="60" cy="60" r="50" fill="#F7931A"/>
      <path d="M75 52C76 45 71 41 64 39L66 31L61 30L59 38C58 38 56 37 55 37L57 29L52 28L50 36C49 36 48 36 47 35L42 34L41 39C41 39 44 40 44 40C46 40 46 41 46 42L42 59C42 60 41 61 40 61C40 61 37 60 37 60L35 66L40 67C41 67 42 67 43 68L41 76L46 77L48 69C49 69 51 70 52 70L50 78L55 79L57 71C67 73 74 72 77 63C79 56 77 52 72 50C76 49 78 46 75 52ZM68 62C67 67 58 65 55 64L57 55C60 56 69 57 68 62ZM65 49C64 54 57 52 54 51L56 43C59 44 66 45 65 49Z" fill="white"/>
    </svg>
  );
}

export function BDOLogo({ className = "w-full h-full" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="120" height="120" rx="20" fill="#005EB8"/>
      <rect x="30" y="40" width="60" height="40" rx="4" fill="white"/>
      <path d="M40 55H50V65H40V55Z" fill="#005EB8"/>
      <path d="M55 55H65V65H55V55Z" fill="#005EB8"/>
      <path d="M70 55H80V65H70V55Z" fill="#005EB8"/>
    </svg>
  );
}

export function BPILogo({ className = "w-full h-full" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="120" height="120" rx="20" fill="#E31837"/>
      <path d="M35 45H55C62 45 67 50 67 57C67 64 62 69 55 69H35V45Z" fill="white"/>
      <path d="M53 45H73C80 45 85 50 85 57C85 64 80 69 73 69H53V45Z" fill="white" fillOpacity="0.8"/>
    </svg>
  );
}

export function UnionBankLogo({ className = "w-full h-full" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="120" height="120" rx="20" fill="#ED1C24"/>
      <path d="M40 40L60 70L80 40" stroke="white" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M35 75H85" stroke="white" strokeWidth="6" strokeLinecap="round"/>
    </svg>
  );
}

export function MetrobankLogo({ className = "w-full h-full" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="120" height="120" rx="20" fill="#D32F2F"/>
      <path d="M45 40V70L60 55L75 70V40" stroke="white" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"/>
      <rect x="35" y="75" width="50" height="6" rx="3" fill="white"/>
    </svg>
  );
}

export function VisaLogo({ className = "w-full h-full" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="120" height="120" rx="20" fill="#1A1F71"/>
      <path d="M30 50L40 70H35L30 50Z" fill="#F7B600"/>
      <path d="M42 50H47L52 70H47L42 50Z" fill="#F7B600"/>
      <path d="M54 50L64 63L67 50H72L65 72H60L54 50Z" fill="#F7B600"/>
      <path d="M74 50H90C92 50 93 51 93 53L91 70H86L87 55H80L79 70H74L76 53C76 51 75 50 74 50Z" fill="#F7B600"/>
    </svg>
  );
}

export function MastercardLogo({ className = "w-full h-full" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="120" height="120" rx="20" fill="white"/>
      <circle cx="47" cy="60" r="25" fill="#EB001B"/>
      <circle cx="73" cy="60" r="25" fill="#F79E1B"/>
    </svg>
  );
}
