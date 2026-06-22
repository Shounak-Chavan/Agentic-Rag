interface LogoProps {
  size?: number
  className?: string
}

export const Logo = ({ size = 32, className = '' }: LogoProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    <circle cx="16" cy="16" r="16" fill="#0D1117" />
    <path
      d="M16 5C16 5 9 12.5 9 18.5C9 22.1 12.1 25 16 25C19.9 25 23 22.1 23 18.5C23 12.5 16 5 16 5Z"
      fill="url(#flame-outer)"
    />
    <path
      d="M16 10C16 10 12 14.5 12 18.5C12 20.7 13.8 22.5 16 22.5C18.2 22.5 20 20.7 20 18.5C20 14.5 16 10 16 10Z"
      fill="url(#flame-inner)"
    />
    <circle cx="16" cy="18.5" r="2.5" fill="#080B10" />
    <defs>
      <linearGradient id="flame-outer" x1="16" y1="5" x2="16" y2="25" gradientUnits="userSpaceOnUse">
        <stop stopColor="#FBBF24" />
        <stop offset="1" stopColor="#F97316" />
      </linearGradient>
      <linearGradient id="flame-inner" x1="16" y1="10" x2="16" y2="22.5" gradientUnits="userSpaceOnUse">
        <stop stopColor="#FDE68A" />
        <stop offset="1" stopColor="#FBBF24" />
      </linearGradient>
    </defs>
  </svg>
)
