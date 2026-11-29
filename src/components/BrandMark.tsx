type BrandMarkProps = {
  className?: string
}

/** A small ring-and-steam glyph: the repeating motif for the SOLACE identity. */
export function BrandMark({ className = '' }: BrandMarkProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="24" cy="28" r="13" stroke="currentColor" strokeWidth="2.6" />
      <path d="M11 28h26" stroke="currentColor" strokeWidth="2.6" />
      <path
        d="M18.5 10.5c-2.1 2.8 2.1 4.2 0 7.1M24 8c-2.1 2.8 2.1 4.2 0 7.1M29.5 10.5c-2.1 2.8 2.1 4.2 0 7.1"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
    </svg>
  )
}
