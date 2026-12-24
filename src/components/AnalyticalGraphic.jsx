/**
 * Purely decorative abstract analytical motif (aria-hidden).
 * Contains zero numeric values, zero percentages, and zero fabricated metrics.
 */
export default function AnalyticalGraphic({ variant = 'hero', className = '' }) {
  if (variant === 'preview-grid') {
    return (
      <svg
        className={className}
        viewBox="0 0 400 225"
        preserveAspectRatio="none"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <pattern id="slot-grid" width="28" height="28" patternUnits="userSpaceOnUse">
            <path d="M 28 0 L 0 0 0 28" fill="none" stroke="rgba(148,163,184,0.35)" strokeWidth="0.7" />
          </pattern>
        </defs>
        <rect width="400" height="225" fill="url(#slot-grid)" />
        {/* Abstract layout wireframe bars (no data values) */}
        <rect x="24" y="150" width="22" height="52" rx="4" fill="rgba(56,189,248,0.22)" />
        <rect x="56" y="124" width="22" height="78" rx="4" fill="rgba(45,212,191,0.28)" />
        <rect x="88" y="138" width="22" height="64" rx="4" fill="rgba(56,189,248,0.2)" />
        <rect x="120" y="102" width="22" height="100" rx="4" fill="rgba(45,212,191,0.32)" />
        <path
          d="M 190 165 C 230 140, 260 158, 295 118 C 325 84, 355 104, 380 72"
          fill="none"
          stroke="rgba(45,212,191,0.45)"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <circle cx="295" cy="118" r="4" fill="rgba(56,189,248,0.65)" />
        <circle cx="380" cy="72" r="4" fill="rgba(45,212,191,0.75)" />
      </svg>
    );
  }

  return (
    <svg
      className={className}
      viewBox="0 0 360 108"
      width="100%"
      height="108"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="motif-area" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2DD4BF" stopOpacity="0.26" />
          <stop offset="100%" stopColor="#2DD4BF" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="motif-line" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#2DD4BF" />
        </linearGradient>
      </defs>

      {/* Horizontal reference guides */}
      <line x1="8" y1="22" x2="352" y2="22" stroke="rgba(148,163,184,0.14)" strokeDasharray="3 5" />
      <line x1="8" y1="54" x2="352" y2="54" stroke="rgba(148,163,184,0.14)" strokeDasharray="3 5" />
      <line x1="8" y1="86" x2="352" y2="86" stroke="rgba(148,163,184,0.22)" />

      {/* Subtle abstract bars */}
      <g fill="rgba(56,189,248,0.18)">
        <rect x="20" y="64" width="14" height="22" rx="3" />
        <rect x="52" y="54" width="14" height="32" rx="3" />
        <rect x="84" y="60" width="14" height="26" rx="3" />
        <rect x="116" y="42" width="14" height="44" rx="3" />
        <rect x="148" y="48" width="14" height="38" rx="3" />
        <rect x="180" y="34" width="14" height="52" rx="3" />
        <rect x="212" y="40" width="14" height="46" rx="3" />
        <rect x="244" y="28" width="14" height="58" rx="3" />
        <rect x="276" y="36" width="14" height="50" rx="3" />
        <rect x="308" y="22" width="14" height="64" rx="3" />
        <rect x="334" y="30" width="14" height="56" rx="3" />
      </g>

      {/* Abstract trend curve */}
      <path
        d="M 16 74 L 59 58 L 91 63 L 123 43 L 155 47 L 187 35 L 219 41 L 251 28 L 283 34 L 315 20 L 342 26 L 342 86 L 16 86 Z"
        fill="url(#motif-area)"
      />
      <path
        d="M 16 74 L 59 58 L 91 63 L 123 43 L 155 47 L 187 35 L 219 41 L 251 28 L 283 34 L 315 20 L 342 26"
        fill="none"
        stroke="url(#motif-line)"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="123" cy="43" r="3.5" fill="#0A1628" stroke="#38BDF8" strokeWidth="2" />
      <circle cx="251" cy="28" r="3.5" fill="#0A1628" stroke="#2DD4BF" strokeWidth="2" />
      <circle cx="315" cy="20" r="4" fill="#2DD4BF" />
    </svg>
  );
}
