interface BrandLogoProps {
  theme?: 'light' | 'dark';
  compact?: boolean;
}

export function BrandLogo({ theme = 'light', compact = false }: BrandLogoProps) {
  const isDark = theme === 'dark';

  return (
    <a
      href="#inicio"
      className="group inline-flex items-center gap-2.5 focus:outline-none"
      aria-label="Imóveis Mancini — Consultoria Imobiliária desde 1928"
    >
      {/* Crisp horizontal-friendly tribute to Mancini's skyline + pitched-roof houses emblem */}
      <span
        className={`relative flex shrink-0 items-center justify-center rounded-xl transition-transform duration-200 group-hover:scale-[1.03] ${
          compact ? 'h-9 w-9' : 'h-10 w-10 sm:h-11 sm:w-11'
        } ${isDark ? 'bg-white/10 ring-1 ring-white/15' : 'bg-[#14171F] shadow-sm'}`}
      >
        <svg viewBox="0 0 64 64" fill="none" className="h-8 w-8 sm:h-9 sm:w-9">
          <path d="M13 48V24L22 19V48H13Z" fill="#94A3B8" opacity="0.5" />
          <path d="M24 48V14L39 9V48H24Z" fill="#C81E25" />
          <path d="M41 48V21L50 17V48H41Z" fill="#CBD5E1" opacity="0.5" />
          <path d="M11 37L23.5 27.5L36 37V50H11V37Z" fill="#FFFFFF" />
          <path
            d="M9.5 38L23.5 26.8L37.5 38"
            stroke="#C81E25"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect x="19.5" y="39" width="8" height="8" rx="1" fill="#14171F" />
          <path d="M23.5 39V47M19.5 43H27.5" stroke="#FFFFFF" strokeWidth="1.2" />
          <path d="M33 40L43 32L53 40V50H33V40Z" fill="#F1F5F9" />
          <path
            d="M31.5 40.5L43 31.3L54.5 40.5"
            stroke="#94141A"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect x="40" y="42" width="6" height="6" rx="0.8" fill="#14171F" />
        </svg>
      </span>

      <div className="flex flex-col leading-none">
        <div className="flex items-center gap-1.5">
          <span
            className={`font-display text-[17px] font-extrabold tracking-tight sm:text-[19px] ${
              isDark ? 'text-white' : 'text-[#14171F]'
            }`}
          >
            Imóveis <span className="text-[#B81D24]">Mancini</span>
          </span>
        </div>
        <span
          className={`mt-1 whitespace-nowrap text-[9.5px] font-semibold uppercase tracking-[0.09em] sm:text-[10.5px] sm:tracking-[0.12em] ${
            isDark ? 'text-white/65' : 'text-[#5C6270]'
          }`}
        >
          Desde 1928 · CRECI 23.308-J
        </span>
      </div>
    </a>
  );
}
