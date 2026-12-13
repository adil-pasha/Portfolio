export type ShipKind = 'xwing' | 'falcon' | 'tie' | 'enterprise';

interface ShipSvgProps {
  theme: 'light' | 'dark';
  jumping?: boolean;
  className?: string;
}

/**
 * 1. Red Squadron X-Wing Starfighter — crisp off-white hull, crimson squadron stripes,
 * blue astromech dome, quad laser tips, and bright coral-magenta sublight engines.
 * Facing RIGHT (+X).
 */
export function XWingSvg({
  theme,
  jumping = false,
  className = '',
}: ShipSvgProps) {
  const isDark = theme === 'dark';
  const outline = isDark ? '#334155' : '#1E293B';

  return (
    <svg
      viewBox="0 0 132 72"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Quad engine exhaust plumes */}
      <g opacity={jumping ? 1 : 0.9}>
        <path
          d={jumping ? 'M0 24 L26 22.5 L26 28.5 L0 27 Z' : 'M11 24.5 L26 23 L26 28 L11 26.5 Z'}
          fill="#FB7185"
          fillOpacity={jumping ? 0.85 : 0.65}
        />
        <path
          d={jumping ? 'M0 45 L26 43.5 L26 49.5 L0 48 Z' : 'M11 45.5 L26 44 L26 49 L11 47.5 Z'}
          fill="#FB7185"
          fillOpacity={jumping ? 0.85 : 0.65}
        />
        <line
          x1={jumping ? 2 : 14}
          y1="25.5"
          x2="27"
          y2="25.5"
          stroke="#FDA4AF"
          strokeWidth={jumping ? 2.4 : 1.6}
          strokeLinecap="round"
        />
        <line
          x1={jumping ? 2 : 14}
          y1="46.5"
          x2="27"
          y2="46.5"
          stroke="#FDA4AF"
          strokeWidth={jumping ? 2.4 : 1.6}
          strokeLinecap="round"
        />
      </g>

      {/* Upper & lower S-foil wings */}
      <path
        d="M28 24 L42 7 L56 7 L49 28 Z"
        fill="#E2E8F0"
        stroke={outline}
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
      <path
        d="M28 48 L42 65 L56 65 L49 44 Z"
        fill="#E2E8F0"
        stroke={outline}
        strokeWidth="1.25"
        strokeLinejoin="round"
      />

      {/* Crimson squadron stripes on wings */}
      <path d="M36 16 L49 16 L47 20 L34 20 Z" fill="#DC2626" />
      <path d="M36 56 L49 56 L47 52 L34 52 Z" fill="#DC2626" />

      {/* Wingtip laser cannons */}
      <line x1="42" y1="8.5" x2="77" y2="8.5" stroke="#94A3B8" strokeWidth="2.1" strokeLinecap="round" />
      <line x1="71" y1="8.5" x2="78" y2="8.5" stroke="#EF4444" strokeWidth="2.2" strokeLinecap="round" />
      <line x1="42" y1="63.5" x2="77" y2="63.5" stroke="#94A3B8" strokeWidth="2.1" strokeLinecap="round" />
      <line x1="71" y1="63.5" x2="78" y2="63.5" stroke="#EF4444" strokeWidth="2.2" strokeLinecap="round" />

      {/* Twin engine nacelles */}
      <rect x="26" y="21.5" width="22" height="8" rx="1.6" fill="#CBD5E1" stroke={outline} strokeWidth="1.15" />
      <rect x="26" y="42.5" width="22" height="8" rx="1.6" fill="#CBD5E1" stroke={outline} strokeWidth="1.15" />
      <rect x="25" y="23" width="3.5" height="5" rx="0.8" fill="#F43F5E" />
      <rect x="25" y="44" width="3.5" height="5" rx="0.8" fill="#F43F5E" />

      {/* Main elongated fuselage */}
      <path
        d="M25 28 L58 27 L124 34 L124 38 L58 45 L25 44 Z"
        fill="#F1F5F9"
        stroke={outline}
        strokeWidth="1.35"
        strokeLinejoin="round"
      />

      {/* Nose cone crimson stripes & yellow trim */}
      <path d="M88 30.2 L103 31.8 L103 40.2 L88 41.8 Z" fill="#DC2626" />
      <path d="M114 33 L123.5 34.1 L123.5 37.9 L114 39 Z" fill="#94A3B8" />
      <rect x="74" y="34" width="9" height="4" rx="0.8" fill="#F59E0B" />

      {/* Astromech droid dome */}
      <circle cx="49" cy="36" r="3.4" fill="#F8FAFC" stroke={outline} strokeWidth="0.9" />
      <path d="M47.2 34.2 A2.5 2.5 0 0 1 50.8 34.2" stroke="#2563EB" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="49.5" cy="36" r="0.9" fill="#2563EB" />

      {/* Tinted cockpit canopy */}
      <path
        d="M56 32 L72 33.2 L72 38.8 L56 40 Z"
        fill="#1E293B"
        stroke="#38BDF8"
        strokeOpacity="0.65"
        strokeWidth="0.95"
      />
      <line x1="60" y1="33.5" x2="69" y2="34.2" stroke="#93C5FD" strokeOpacity="0.6" strokeWidth="0.9" />
    </svg>
  );
}

/**
 * 2. Corellian YT-1300 Freighter (Millennium Falcon) — weathered warm grey saucer,
 * twin forward mandibles, rust-red hull panels, offset cockpit, and cyan sublight drive.
 * Facing RIGHT (+X).
 */
export function FalconSvg({
  theme,
  jumping = false,
  className = '',
}: ShipSvgProps) {
  const isDark = theme === 'dark';
  const outline = isDark ? '#334155' : '#1E293B';

  return (
    <svg
      viewBox="0 0 136 96"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Wide electric-blue sublight drive glow */}
      <path
        d={jumping ? 'M2 24 A44 44 0 0 0 2 72' : 'M10 27 A40 40 0 0 0 10 69'}
        stroke="#38BDF8"
        strokeOpacity={jumping ? 0.95 : 0.7}
        strokeWidth={jumping ? 5.5 : 3.5}
        strokeLinecap="round"
      />
      <path
        d="M14 30 A37 37 0 0 0 14 66"
        stroke="#BAE6FD"
        strokeWidth={jumping ? 2.8 : 2}
        strokeLinecap="round"
      />

      {/* Side docking ring extensions */}
      <rect x="44" y="7" width="14" height="10" rx="2" fill="#CBD5E1" stroke={outline} strokeWidth="1.2" />
      <rect x="44" y="79" width="14" height="10" rx="2" fill="#CBD5E1" stroke={outline} strokeWidth="1.2" />

      {/* Offset starboard cockpit corridor & pod */}
      <path
        d="M72 64 L106 72 L106 81 L68 74 Z"
        fill="#CBD5E1"
        stroke={outline}
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path
        d="M104 71 L117 73.5 L117 80.5 L104 82 Z"
        fill="#334155"
        stroke="#38BDF8"
        strokeOpacity="0.7"
        strokeWidth="1"
      />

      {/* Primary circular saucer & twin forward mandibles */}
      <path
        d="M52 13 C28 13 14 29 14 48 C14 67 28 83 52 83 C66 83 78 77 85 68 L128 60 L128 53 L92 50.5 L92 45.5 L128 43 L128 36 L85 28 C78 19 66 13 52 13 Z"
        fill="#E2DDD3"
        stroke={outline}
        strokeWidth="1.4"
        strokeLinejoin="round"
      />

      {/* Weathered rust-red & warm taupe hull plating details */}
      <path d="M90 31 L114 35.5 L114 41.5 L88 39.5 Z" fill="#B45309" fillOpacity="0.82" />
      <path d="M90 65 L114 60.5 L114 54.5 L88 56.5 Z" fill="#B45309" fillOpacity="0.82" />
      <path d="M29 29 L41 25 L43 34 L31 37 Z" fill="#9A3412" fillOpacity="0.72" />
      <path d="M29 67 L41 71 L43 62 L31 59 Z" fill="#64748B" fillOpacity="0.55" />

      {/* Rear circular engine vents */}
      {[32, 41, 50, 59].map((cy) => (
        <circle key={cy} cx="26" cy={cy} r="3" fill="#475569" stroke={outline} strokeWidth="0.9" />
      ))}

      {/* Central dorsal turret hub */}
      <circle cx="52" cy="48" r="11" fill="#CBD5E1" stroke={outline} strokeWidth="1.25" />
      <circle cx="52" cy="48" r="5" fill="#475569" stroke={outline} strokeWidth="1" />
      <line x1="52" y1="44" x2="64" y2="45.5" stroke="#1E293B" strokeWidth="1.2" />
      <line x1="52" y1="52" x2="64" y2="50.5" stroke="#1E293B" strokeWidth="1.2" />

      {/* Sensor rectenna dish */}
      <circle cx="72" cy="31" r="4.5" fill="#F8FAFC" stroke={outline} strokeWidth="1.1" />
      <circle cx="72" cy="31" r="1.4" fill="#B45309" />

      {/* Hull seam lines */}
      <line x1="52" y1="13" x2="52" y2="37" stroke={outline} strokeOpacity="0.4" strokeWidth="0.9" />
      <line x1="52" y1="59" x2="52" y2="83" stroke={outline} strokeOpacity="0.4" strokeWidth="0.9" />
    </svg>
  );
}

/**
 * 3. Imperial TIE Interceptor — sharp dagger solar wing panels in deep blue-black
 * with cool steel struts, spherical central pod, green laser tips, and cyan ion glow.
 * Facing RIGHT (+X).
 */
export function TieInterceptorSvg({
  theme,
  jumping = false,
  className = '',
}: ShipSvgProps) {
  const isDark = theme === 'dark';
  const frameStroke = isDark ? '#94A3B8' : '#1E293B';

  return (
    <svg
      viewBox="0 0 116 84"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Twin ion engine glow */}
      <g opacity={jumping ? 1 : 0.9}>
        <line
          x1={jumping ? 2 : 16}
          y1="38"
          x2="34"
          y2="38"
          stroke="#22D3EE"
          strokeWidth={jumping ? 2.6 : 1.7}
          strokeLinecap="round"
        />
        <line
          x1={jumping ? 2 : 16}
          y1="46"
          x2="34"
          y2="46"
          stroke="#22D3EE"
          strokeWidth={jumping ? 2.6 : 1.7}
          strokeLinecap="round"
        />
      </g>

      {/* Upper & lower dagger solar-collector wings */}
      <path
        d="M14 14 L58 6 L108 16 L84 23 L30 22 Z"
        fill="#1E3A5F"
        stroke={frameStroke}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M14 70 L58 78 L108 68 L84 61 L30 62 Z"
        fill="#1E3A5F"
        stroke={frameStroke}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />

      {/* Solar panel rib lines */}
      <path
        d="M36 10 L36 22 M58 6 L58 22.5 M80 11 L80 22.5"
        stroke="#64748B"
        strokeOpacity="0.65"
        strokeWidth="0.9"
      />
      <path
        d="M36 74 L36 62 M58 78 L58 61.5 M80 73 L80 61.5"
        stroke="#64748B"
        strokeOpacity="0.65"
        strokeWidth="0.9"
      />

      {/* Wingtip emerald laser emitters */}
      <circle cx="108" cy="16" r="2.1" fill="#4ADE80" />
      <circle cx="108" cy="68" r="2.1" fill="#4ADE80" />

      {/* Wing-to-pod structural pylons */}
      <rect x="44" y="21" width="12" height="42" rx="1.5" fill="#94A3B8" stroke={frameStroke} strokeWidth="1.2" />

      {/* Central spherical cockpit pod */}
      <circle cx="50" cy="42" r="14" fill="#CBD5E1" stroke={frameStroke} strokeWidth="1.4" />
      <circle cx="50" cy="42" r="9.5" fill="#64748B" stroke={frameStroke} strokeWidth="1" />

      {/* Iconic forward dark viewport */}
      <path
        d="M52 34.5 L62.5 38 L62.5 46 L52 49.5 L48 42 Z"
        fill="#0F172A"
        stroke="#94A3B8"
        strokeWidth="1"
      />
      {/* Viewport radial spokes */}
      <line x1="55" y1="36.5" x2="55" y2="47.5" stroke="#475569" strokeWidth="0.8" />
      <line x1="50" y1="42" x2="62" y2="42" stroke="#475569" strokeWidth="0.8" />

      {/* Ion exhaust ports */}
      <circle cx="36" cy="38" r="2" fill="#22D3EE" />
      <circle cx="36" cy="46" r="2" fill="#22D3EE" />
    </svg>
  );
}

/**
 * 4. Federation Starship (Constitution / Enterprise class) — pearl-silver saucer,
 * gold & crimson registry trim, cobalt deflector, and crimson-tipped glowing blue warp nacelles.
 * Facing RIGHT (+X).
 */
export function EnterpriseSvg({
  theme,
  jumping = false,
  className = '',
}: ShipSvgProps) {
  const isDark = theme === 'dark';
  const outline = isDark ? '#475569' : '#1E293B';

  return (
    <svg
      viewBox="0 0 148 76"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Warp nacelle blue Cherenkov trails */}
      <g opacity={jumping ? 1 : 0.88}>
        <path
          d={jumping ? 'M0 11 L16 9.5 L16 16.5 L0 15 Z' : 'M6 11.5 L16 10.5 L16 15.5 L6 14.5 Z'}
          fill="#38BDF8"
          fillOpacity="0.6"
        />
        <path
          d={jumping ? 'M0 61 L16 59.5 L16 66.5 L0 65 Z' : 'M6 61.5 L16 60.5 L16 65.5 L6 64.5 Z'}
          fill="#38BDF8"
          fillOpacity="0.6"
        />
      </g>

      {/* Swept nacelle support pylons */}
      <path d="M46 16 L62 34 L70 34 L54 16 Z" fill="#CBD5E1" stroke={outline} strokeWidth="1.15" />
      <path d="M46 60 L62 42 L70 42 L54 60 Z" fill="#CBD5E1" stroke={outline} strokeWidth="1.15" />

      {/* Twin warp nacelles with blue coils & crimson Bussard collectors */}
      <rect x="16" y="8" width="54" height="10" rx="5" fill="#E2E8F0" stroke={outline} strokeWidth="1.25" />
      <rect x="24" y="11" width="32" height="4" rx="2" fill="#38BDF8" />
      <path d="M62 8.5 L66 8.5 A4.5 4.5 0 0 1 66 17.5 L62 17.5 Z" fill="#DC2626" />
      <circle cx="66.5" cy="13" r="1.7" fill="#FCA5A5" />

      <rect x="16" y="58" width="54" height="10" rx="5" fill="#E2E8F0" stroke={outline} strokeWidth="1.25" />
      <rect x="24" y="61" width="32" height="4" rx="2" fill="#38BDF8" />
      <path d="M62 58.5 L66 58.5 A4.5 4.5 0 0 1 66 67.5 L62 67.5 Z" fill="#DC2626" />
      <circle cx="66.5" cy="63" r="1.7" fill="#FCA5A5" />

      {/* Secondary engineering hull */}
      <path
        d="M36 33 L84 31 L84 45 L36 43 C32 42 32 34 36 33 Z"
        fill="#CBD5E1"
        stroke={outline}
        strokeWidth="1.25"
      />
      {/* Glowing cobalt navigational deflector accent */}
      <ellipse cx="78" cy="38" rx="3.2" ry="4.5" fill="#2563EB" />
      <ellipse cx="79" cy="38" rx="1.4" ry="2.2" fill="#93C5FD" />

      {/* Primary saucer hull */}
      <circle cx="108" cy="38" r="28" fill="#F1F5F9" stroke={outline} strokeWidth="1.4" />
      {/* Gold & crimson saucer rings */}
      <circle cx="108" cy="38" r="22.5" stroke="#D97706" strokeOpacity="0.7" strokeWidth="1.1" />
      <circle cx="108" cy="38" r="15.5" stroke="#94A3B8" strokeWidth="0.9" />
      <path d="M126 24 A22 22 0 0 1 126 52" stroke="#DC2626" strokeWidth="2.2" strokeLinecap="round" />

      {/* Bridge dome */}
      <circle cx="108" cy="38" r="7" fill="#E2E8F0" stroke={outline} strokeWidth="1.15" />
      <circle cx="108" cy="38" r="3" fill="#38BDF8" fillOpacity="0.85" />
    </svg>
  );
}

export function SpaceshipSvg({
  kind,
  theme,
  jumping = false,
  className = '',
}: ShipSvgProps & { kind: ShipKind }) {
  switch (kind) {
    case 'xwing':
      return <XWingSvg theme={theme} jumping={jumping} className={className} />;
    case 'falcon':
      return <FalconSvg theme={theme} jumping={jumping} className={className} />;
    case 'tie':
      return <TieInterceptorSvg theme={theme} jumping={jumping} className={className} />;
    case 'enterprise':
      return <EnterpriseSvg theme={theme} jumping={jumping} className={className} />;
  }
}
