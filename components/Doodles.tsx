import React from "react";

interface DoodleProps {
  className?: string;
}

export function DoodleSpark({ className = "h-10 w-10 text-lime" }: DoodleProps) {
  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" className={className}>
      <path
        d="M24 3 C25.5 16, 32 22.5, 45 24 C32 25.5, 25.5 32, 24 45 C22.5 32, 16 25.5, 3 24 C16 22.5, 22.5 16, 24 3 Z"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <circle cx="38" cy="11" r="1.8" fill="currentColor" />
    </svg>
  );
}

export function DoodlePaperPlane({ className = "h-12 w-16 text-primary/80" }: DoodleProps) {
  return (
    <svg viewBox="0 0 76 52" fill="none" aria-hidden="true" className={className}>
      <path
        d="M16 26 L68 8 L50 44 L36 30 L16 26 Z"
        stroke="currentColor"
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      <path d="M36 30 L68 8" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M4 34 C9 32, 13 36, 18 33" stroke="#d6ff3d" strokeWidth="2" strokeDasharray="3 4" strokeLinecap="round" />
    </svg>
  );
}

export function DoodleCurvedArrow({ className = "h-12 w-20 text-lime" }: DoodleProps) {
  return (
    <svg viewBox="0 0 92 48" fill="none" aria-hidden="true" className={className}>
      <path
        d="M6 10 C22 36, 56 38, 82 18"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M72 15 L83 18 L78 28"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function DoodleCoffeeTerminal({ className = "h-16 w-20 text-[#f4b860]" }: DoodleProps) {
  return (
    <svg viewBox="0 0 96 68" fill="none" aria-hidden="true" className={className}>
      {/* Mini terminal window */}
      <rect x="6" y="16" width="52" height="38" rx="6" stroke="currentColor" strokeWidth="2.3" />
      <path d="M6 26 H58" stroke="currentColor" strokeWidth="2" />
      <circle cx="14" cy="21" r="1.7" fill="#ff5a36" />
      <circle cx="21" cy="21" r="1.7" fill="#d6ff3d" />
      <path d="M16 35 L23 40 L16 45" stroke="#d6ff3d" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M28 45 H42" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      {/* Mug beside terminal */}
      <path d="M66 32 H84 V44 C84 50, 80 54, 75 54 C70 54, 66 50, 66 44 Z" stroke="currentColor" strokeWidth="2.3" strokeLinejoin="round" />
      <path d="M84 35 H88 C90 35, 91 37, 91 39 C91 41, 90 43, 88 43 H84" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M71 26 C71 23, 73.5 23, 73.5 20 M78 26 C78 23, 80.5 23, 80.5 20" stroke="#ff9eb5" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function DoodleDisconnected({ className = "h-28 w-60 text-tomato" }: DoodleProps) {
  return (
    <svg viewBox="0 0 240 100" fill="none" aria-hidden="true" className={className}>
      {/* Left cord & plug */}
      <path d="M8 52 C28 52, 34 38, 56 38 H86" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
      <rect x="82" y="28" width="22" height="20" rx="4" stroke="currentColor" strokeWidth="3.5" fill="#16161a" />
      <path d="M104 33 H114 M104 43 H114" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
      {/* Spark gap */}
      <path d="M122 22 L119 31 M128 38 L134 34 M121 56 L124 47" stroke="#d6ff3d" strokeWidth="3" strokeLinecap="round" />
      <circle cx="120" cy="40" r="2.5" fill="#d6ff3d" />
      {/* Right socket & cord */}
      <rect x="136" y="42" width="22" height="22" rx="4" stroke="#f2f1f7" strokeWidth="3.5" fill="#16161a" />
      <path d="M158 53 H184 C202 53, 210 68, 232 68" stroke="#f2f1f7" strokeWidth="4" strokeLinecap="round" />
      {/* Squiggle annotation */}
      <path d="M40 78 C58 70, 74 86, 92 78" stroke="#b5b5ad" strokeWidth="2" strokeDasharray="3 4" strokeLinecap="round" />
    </svg>
  );
}

export function RocketDoodle({ className = "h-20 w-14 text-[#ff9eb5]" }: DoodleProps) {
  return (
    <svg viewBox="0 0 64 96" fill="none" aria-hidden="true" className={className}>
      <path
        d="M32 9 C42 22, 45 41, 40 57 L24 57 C19 41, 22 22, 32 9 Z"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <path d="M25 22 C29 20, 35 20, 39 22" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="32" cy="36" r="5.5" stroke="currentColor" strokeWidth="2.4" />
      <path d="M24 46 L13 59 L24 56" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M40 46 L51 59 L40 56" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M28 63 C26 70, 32 72, 32 78 C32 72, 38 70, 36 63" stroke="#d6ff3d" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M32 82 L32 92" stroke="currentColor" strokeWidth="2.4" strokeDasharray="3 5" strokeLinecap="round" />
    </svg>
  );
}

export function SpiralDoodle({ className = "h-12 w-12 text-primary/75" }: DoodleProps) {
  return (
    <svg viewBox="0 0 60 60" fill="none" aria-hidden="true" className={className}>
      <path
        d="M30 30 C30 24, 37 24, 37 30 C37 39, 21 39, 21 29 C21 17, 43 17, 43 30 C43 45, 14 45, 14 27 C14 11, 50 11, 49 32"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function LightbulbDoodle({ className = "h-14 w-12 text-[#f4b860]" }: DoodleProps) {
  return (
    <svg viewBox="0 0 56 64" fill="none" aria-hidden="true" className={className}>
      <path
        d="M28 14 C19 14, 13 20.5, 13 29 C13 35.5, 17 39.5, 20.5 43 L20.5 47 H35.5 L35.5 43 C39 39.5, 43 35.5, 43 29 C43 20.5, 37 14, 28 14 Z"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path d="M22 52 H34 M24 57 H32" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M25 36 C25 31, 31 31, 31 36" stroke="#d6ff3d" strokeWidth="2" strokeLinecap="round" />
      <path
        d="M28 4 V8 M9 15 L12.5 18 M47 15 L43.5 18 M5 29 H9 M47 29 H51"
        stroke="currentColor"
        strokeWidth="2.3"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function SmileyDoodle({ className = "h-10 w-10 text-[#f4b860]" }: DoodleProps) {
  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" className={className}>
      <circle cx="24" cy="24" r="18" stroke="currentColor" strokeWidth="2.5" />
      <circle cx="17.5" cy="19.5" r="2.2" fill="currentColor" />
      <circle cx="30.5" cy="19.5" r="2.2" fill="currentColor" />
      <path
        d="M15.5 28 C18.5 33.5, 29.5 33.5, 32.5 28"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path d="M12.5 25.5 C13.5 26, 15 26.5, 16 26 M35.5 25.5 C34.5 26, 33 26.5, 32 26" stroke="#ff9eb5" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function HeartDoodle({ className = "h-10 w-10 text-[#ff9eb5]" }: DoodleProps) {
  return (
    <svg viewBox="0 0 48 44" fill="none" aria-hidden="true" className={className}>
      <path
        d="M24 38 C24 38 6 26 6 15 C6 9.5 10.5 6 15.5 6 C19 6 22 8 24 11 C26 8 29 6 32.5 6 C37.5 6 42 9.5 42 15 C42 26 24 38 24 38 Z"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path d="M13 13 C13 11, 15 10, 17 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function BoltDoodle({ className = "h-14 w-9 text-[#f4b860]" }: DoodleProps) {
  return (
    <svg viewBox="0 0 36 56" fill="none" aria-hidden="true" className={className}>
      <path
        d="M21 4 L6 30 H18 L14 52 L30 24 H18 L21 4 Z"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function SquiggleUnderline({ className = "w-full h-3 text-lime" }: DoodleProps) {
  return (
    <svg viewBox="0 0 220 14" fill="none" aria-hidden="true" className={className}>
      <path
        d="M2 8 C18 2, 34 12, 50 7 C66 2, 82 12, 98 7 C114 2, 130 12, 146 7 C162 2, 178 12, 194 7 C204 4, 212 8, 218 7"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function AsteriskBurst({ className = "h-8 w-8 text-[#5ce1e6]" }: DoodleProps) {
  return (
    <svg viewBox="0 0 40 40" fill="none" aria-hidden="true" className={className}>
      <path
        d="M20 4 V36 M4 20 H36 M9 9 L31 31 M31 9 L9 31"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function EnvelopeDoodle({ className = "h-14 w-16 text-lime" }: DoodleProps) {
  return (
    <svg viewBox="0 0 72 54" fill="none" aria-hidden="true" className={className}>
      <rect x="6" y="10" width="60" height="36" rx="6" stroke="currentColor" strokeWidth="2.4" />
      <path d="M8 14 L36 32 L64 14" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="62" cy="10" r="6" fill="#ff5a36" stroke="#16161a" strokeWidth="2" />
    </svg>
  );
}

export {
  DoodleSpark as SparkleDoodle,
  DoodlePaperPlane as PaperPlaneDoodle,
  DoodleCurvedArrow as CurvedArrowDoodle,
  SquiggleUnderline as DoodleSquiggle,
};

export function DoodleStamp({
  className = "h-24 w-24 text-lime",
}: DoodleProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 100 100"
      fill="none"
      className={className}
    >
      <circle
        cx="50"
        cy="50"
        r="42"
        stroke="currentColor"
        strokeWidth="2"
        strokeDasharray="5 4"
      />
      <circle
        cx="50"
        cy="50"
        r="32"
        stroke="currentColor"
        strokeWidth="1.6"
        opacity="0.7"
      />
      <path
        d="M22 46 Q36 40 50 46 T78 46"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M22 56 Q36 50 50 56 T78 56"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <text
        x="50"
        y="34"
        textAnchor="middle"
        fill="currentColor"
        fontSize="8"
        fontFamily="monospace"
        letterSpacing="1.6"
      >
        MUMBAI · IST
      </text>
      <text
        x="50"
        y="74"
        textAnchor="middle"
        fill="currentColor"
        fontSize="8"
        fontFamily="monospace"
        letterSpacing="1.4"
      >
        DIRECT MAIL
      </text>
    </svg>
  );
}

export function ProjectSchematic({
  slug,
  accentHex,
}: {
  slug: string;
  accentHex: string;
}) {
  switch (slug) {
    case "uniflow":
      return (
        <svg viewBox="0 0 360 200" fill="none" className="w-full h-auto">
          <rect x="16" y="18" width="328" height="164" rx="14" stroke="rgba(255,255,255,0.16)" strokeWidth="1.5" />
          <circle cx="34" cy="34" r="4" fill="#ff5f56" />
          <circle cx="48" cy="34" r="4" fill="#ffbd2e" />
          <circle cx="62" cy="34" r="4" fill="#27c93f" />
          <rect x="28" y="54" width="90" height="112" rx="8" stroke={accentHex} strokeWidth="1.5" fill="rgba(214,255,61,0.06)" />
          <path d="M40 74 H104 M40 92 H92 M40 110 H98 M40 128 H84" stroke="rgba(255,255,255,0.45)" strokeWidth="2" strokeLinecap="round" />
          <rect x="132" y="54" width="198" height="50" rx="8" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" />
          <circle cx="152" cy="79" r="10" stroke={accentHex} strokeWidth="2" />
          <path d="M172 74 H270 M172 86 H230" stroke="rgba(255,255,255,0.6)" strokeWidth="2" strokeLinecap="round" />
          <rect x="132" y="116" width="94" height="50" rx="8" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" />
          <rect x="236" y="116" width="94" height="50" rx="8" stroke={accentHex} strokeWidth="1.5" strokeDasharray="4 4" />
          <path d="M148 140 H206 M252 140 H310" stroke={accentHex} strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case "elora":
      return (
        <svg viewBox="0 0 360 200" fill="none" className="w-full h-auto">
          <circle cx="96" cy="100" r="54" stroke={accentHex} strokeWidth="2" strokeDasharray="6 5" />
          <path d="M96 64 C116 74, 122 102, 96 130 C70 102, 76 74, 96 64 Z" stroke={accentHex} strokeWidth="2.2" fill="rgba(255,158,181,0.12)" />
          <path d="M96 78 V124" stroke={accentHex} strokeWidth="1.8" strokeLinecap="round" />
          <path d="M158 100 H206" stroke="rgba(255,255,255,0.5)" strokeWidth="2" strokeDasharray="4 4" />
          <path d="M198 93 L208 100 L198 107" stroke={accentHex} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="218" y="42" width="122" height="116" rx="12" stroke="rgba(255,255,255,0.22)" strokeWidth="1.6" />
          <path d="M234 72 H324 M234 96 H300 M234 120 H312" stroke="rgba(255,255,255,0.5)" strokeWidth="2" strokeLinecap="round" />
          <circle cx="316" cy="138" r="10" fill={accentHex} opacity="0.85" />
        </svg>
      );
    case "ai-music-generator":
      return (
        <svg viewBox="0 0 360 200" fill="none" className="w-full h-auto">
          <rect x="24" y="34" width="312" height="132" rx="16" stroke="rgba(255,255,255,0.18)" strokeWidth="1.5" />
          {[32, 56, 84, 48, 96, 68, 108, 60, 88, 44, 72, 36].map((h, i) => (
            <rect
              key={i}
              x={52 + i * 22}
              y={100 - h / 2}
              width="10"
              height={h}
              rx="5"
              fill={i % 3 === 0 ? accentHex : "rgba(255,255,255,0.35)"}
            />
          ))}
          <circle cx="180" cy="150" r="10" stroke={accentHex} strokeWidth="2" />
          <path d="M177 145 L186 150 L177 155 Z" fill={accentHex} />
        </svg>
      );
    case "hotel-trp-system":
      return (
        <svg viewBox="0 0 360 200" fill="none" className="w-full h-auto">
          <rect x="42" y="38" width="96" height="96" rx="10" stroke={accentHex} strokeWidth="2" />
          <rect x="56" y="52" width="24" height="24" rx="3" stroke={accentHex} strokeWidth="2" />
          <rect x="100" y="52" width="24" height="24" rx="3" stroke={accentHex} strokeWidth="2" />
          <rect x="56" y="96" width="24" height="24" rx="3" stroke={accentHex} strokeWidth="2" />
          <rect x="100" y="96" width="20" height="20" fill={accentHex} opacity="0.7" />
          <path d="M150 86 H204" stroke="rgba(255,255,255,0.5)" strokeWidth="2" strokeDasharray="4 4" />
          <rect x="216" y="24" width="96" height="152" rx="16" stroke="rgba(255,255,255,0.28)" strokeWidth="1.8" />
          <path d="M234 56 H294 M234 78 H282 M234 100 H290" stroke="rgba(255,255,255,0.5)" strokeWidth="2" strokeLinecap="round" />
          <rect x="234" y="128" width="60" height="26" rx="13" fill={accentHex} />
        </svg>
      );
    case "faq-engine":
      return (
        <svg viewBox="0 0 360 200" fill="none" className="w-full h-auto">
          <rect x="28" y="36" width="304" height="38" rx="19" stroke={accentHex} strokeWidth="2" />
          <circle cx="52" cy="55" r="8" stroke={accentHex} strokeWidth="2" />
          <path d="M58 61 L64 67" stroke={accentHex} strokeWidth="2" strokeLinecap="round" />
          <path d="M76 55 H196" stroke="rgba(255,255,255,0.65)" strokeWidth="2.2" strokeLinecap="round" />
          <rect x="28" y="92" width="142" height="72" rx="12" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" />
          <rect x="190" y="92" width="142" height="72" rx="12" stroke={accentHex} strokeWidth="1.8" fill="rgba(92,225,230,0.08)" />
          <path d="M46 118 H148 M46 136 H120" stroke="rgba(255,255,255,0.35)" strokeWidth="2" strokeLinecap="round" />
          <path d="M208 118 H308 M208 136 H286" stroke={accentHex} strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 360 200" fill="none" className="w-full h-auto">
          <rect x="28" y="28" width="304" height="144" rx="16" stroke="rgba(255,255,255,0.2)" strokeWidth="1.6" />
          <circle cx="110" cy="100" r="40" stroke={accentHex} strokeWidth="2" />
          <circle cx="110" cy="100" r="22" stroke="rgba(255,255,255,0.35)" strokeWidth="1.5" strokeDasharray="3 3" />
          <path d="M174 72 H298 M174 96 H274 M174 120 H288" stroke="rgba(255,255,255,0.55)" strokeWidth="2.2" strokeLinecap="round" />
          <rect x="174" y="138" width="76" height="18" rx="9" fill={accentHex} />
        </svg>
      );
  }
}
