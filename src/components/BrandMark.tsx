import React from 'react'

interface BrandMarkProps {
  className?: string
}

export const BrandMark: React.FC<BrandMarkProps> = ({ className = 'h-10 w-10' }) => (
  <svg
    viewBox="0 0 48 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="fogla-crest-grad" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#B33800" />
        <stop offset="55%" stopColor="#D45D00" />
        <stop offset="100%" stopColor="#E48400" />
      </linearGradient>
    </defs>
    <rect width="48" height="48" rx="12" fill="url(#fogla-crest-grad)" />
    <path
      d="M12 34V22.5C12 15.873 17.373 10.5 24 10.5C30.627 10.5 36 15.873 36 22.5V34"
      stroke="#FEFBF5"
      strokeWidth="2.1"
      strokeLinecap="round"
    />
    <path
      d="M18 34V24.5C18 21.186 20.686 18.5 24 18.5C27.314 18.5 30 21.186 30 24.5V34"
      stroke="#FDE4A3"
      strokeWidth="1.9"
      strokeLinecap="round"
    />
    <path d="M9.5 34.5H38.5M24 7.5V10.5" stroke="#FEFBF5" strokeWidth="2.1" strokeLinecap="round" />
    <circle cx="24" cy="25.5" r="2.2" fill="#FEFBF5" />
  </svg>
)
