interface IconProps {
  className?: string;
}

/** GitHub mark (lucide-react no longer ships brand icons). */
export function GithubMark({ className }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.19-.02-2.16-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.02 1.75 2.68 1.25 3.33.95.1-.74.4-1.25.72-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .96-.31 3.15 1.18a10.9 10.9 0 0 1 2.87-.39c.97 0 1.96.13 2.87.39 2.18-1.49 3.14-1.18 3.14-1.18.63 1.59.24 2.76.12 3.05.73.81 1.18 1.83 1.18 3.09 0 4.41-2.69 5.38-5.25 5.67.41.35.78 1.05.78 2.12 0 1.53-.01 2.77-.01 3.15 0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

/** Four-point print star used as an authored ornament. */
export function StarBurst({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
      <path d="M12 0c.86 6.86 5.14 11.14 12 12-6.86.86-11.14 5.14-12 12-.86-6.86-5.14-11.14-12-12C6.86 11.14 11.14 6.86 12 0Z" />
    </svg>
  );
}

export function BrandGlyph() {
  return (
    <svg viewBox="0 0 64 64" width="18" height="18" aria-hidden="true" focusable="false">
      <path
        d="M14 46V18l18 20 18-20v28"
        fill="none"
        stroke="currentColor"
        strokeWidth="8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Rotating studio seal in the hero collage. */
export function StudioSeal({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 120 120" aria-hidden="true" focusable="false">
      <circle cx="60" cy="60" r="57" fill="#d9ff57" stroke="#0d0f1e" strokeWidth="1.5" />
      <g className="seal__spin">
        <defs>
          <path id="seal-arc" d="M 60,60 m -43,0 a 43,43 0 1,1 86,0 a 43,43 0 1,1 -86,0" />
        </defs>
        <text
          fill="#0d0f1e"
          fontFamily="'DM Mono', ui-monospace, monospace"
          fontSize="10.6"
          fontWeight="500"
          letterSpacing="1.55"
        >
          <textPath href="#seal-arc" startOffset="0">
            OPEN STUDIO · ALWAYS LEARNING ·
          </textPath>
        </text>
      </g>
      <path
        transform="translate(46.5 46.5) scale(1.125)"
        d="M12 0c.86 6.86 5.14 11.14 12 12-6.86.86-11.14 5.14-12 12-.86-6.86-5.14-11.14-12-12C6.86 11.14 11.14 6.86 12 0Z"
        fill="#0d0f1e"
      />
    </svg>
  );
}
