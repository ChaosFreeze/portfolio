import type { ProjectArtworkId } from '@/data/portfolio';

interface ProjectArtworkProps {
  artworkId: ProjectArtworkId;
  className?: string;
}

export function ProjectArtwork({
  artworkId,
  className = 'block h-full w-full object-cover',
}: ProjectArtworkProps) {
  switch (artworkId) {
    case 'manipulator':
      return (
        <svg
          viewBox="0 0 640 480"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="p1-bg" cx="65%" cy="30%" r="75%">
              <stop offset="0%" stopColor="#272524" />
              <stop offset="100%" stopColor="#141314" />
            </radialGradient>
            <linearGradient id="p1-metal" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#E7E5E0" />
              <stop offset="55%" stopColor="#A8A39B" />
              <stop offset="100%" stopColor="#6B6761" />
            </linearGradient>
            <linearGradient id="p1-dark" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#353437" />
              <stop offset="100%" stopColor="#1A191C" />
            </linearGradient>
            <radialGradient id="p1-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#E0454A" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#E0454A" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="640" height="480" fill="url(#p1-bg)" />
          <circle cx="430" cy="170" r="190" fill="url(#p1-glow)" />
          <ellipse cx="320" cy="404" rx="225" ry="26" fill="#0B0B0C" fillOpacity="0.65" />
          <circle cx="290" cy="245" r="165" stroke="#F3F1EC" strokeOpacity="0.07" strokeWidth="1.2" />
          <path
            d="M 380 148 C 445 130, 495 182, 485 268"
            stroke="#E0454A"
            strokeOpacity="0.6"
            strokeWidth="2"
            strokeDasharray="5 7"
            strokeLinecap="round"
          />
          <rect
            x="148"
            y="328"
            width="224"
            height="62"
            rx="14"
            fill="url(#p1-dark)"
            stroke="#48464B"
            strokeWidth="1.5"
          />
          <rect x="168" y="344" width="184" height="10" rx="5" fill="#121214" />
          <circle cx="192" cy="390" r="24" fill="#1E1D20" stroke="#7A7670" strokeWidth="3" />
          <circle cx="192" cy="390" r="8" fill="#E0454A" />
          <circle cx="328" cy="390" r="24" fill="#1E1D20" stroke="#7A7670" strokeWidth="3" />
          <circle cx="328" cy="390" r="8" fill="#E0454A" />
          <rect x="218" y="294" width="84" height="36" rx="8" fill="url(#p1-metal)" />
          <path d="M 260 296 L 204 184" stroke="url(#p1-metal)" strokeWidth="28" strokeLinecap="round" />
          <path d="M 260 296 L 204 184" stroke="#222124" strokeWidth="4" strokeLinecap="round" opacity="0.45" />
          <path d="M 204 184 L 368 148" stroke="url(#p1-metal)" strokeWidth="22" strokeLinecap="round" />
          <path d="M 368 148 L 424 196" stroke="#3D3C40" strokeWidth="14" strokeLinecap="round" />
          <path
            d="M 424 196 L 448 188 M 424 196 L 442 218"
            stroke="#E7E5E0"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <rect x="446" y="198" width="44" height="44" rx="7" fill="#E0454A" transform="rotate(14 468 220)" />
          <rect
            x="454"
            y="206"
            width="28"
            height="28"
            rx="4"
            fill="#F3F1EC"
            fillOpacity="0.18"
            transform="rotate(14 468 220)"
          />
          <circle cx="260" cy="296" r="20" fill="#232226" stroke="#E7E5E0" strokeWidth="3" />
          <circle cx="260" cy="296" r="7" fill="#E0454A" />
          <circle cx="204" cy="184" r="18" fill="#232226" stroke="#E7E5E0" strokeWidth="3" />
          <circle cx="204" cy="184" r="6" fill="#E7E5E0" />
          <circle cx="368" cy="148" r="14" fill="#232226" stroke="#E7E5E0" strokeWidth="2.5" />
          <circle cx="368" cy="148" r="5" fill="#E0454A" />
        </svg>
      );

    case 'mpc-rover':
      return (
        <svg
          viewBox="0 0 560 700"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="p2-bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#1E1D1F" />
              <stop offset="100%" stopColor="#121113" />
            </linearGradient>
            <linearGradient id="p2-chassis" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#EAE6DF" />
              <stop offset="100%" stopColor="#9A958D" />
            </linearGradient>
          </defs>
          <rect width="560" height="700" fill="url(#p2-bg)" />
          <path
            d="M 80 680 C 90 470, 440 430, 460 190 C 468 100, 415 40, 380 -20"
            stroke="#2D2C30"
            strokeWidth="140"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M 80 680 C 90 470, 440 430, 460 190 C 468 100, 415 40, 380 -20"
            stroke="#19181B"
            strokeWidth="112"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M 80 680 C 95 475, 435 425, 456 190 C 464 102, 412 40, 380 -20"
            stroke="#F3F1EC"
            strokeOpacity="0.16"
            strokeWidth="2"
            strokeDasharray="6 10"
            fill="none"
          />
          <path
            d="M 278 390 C 378 345, 446 276, 456 184"
            stroke="#E0454A"
            strokeWidth="4.5"
            strokeLinecap="round"
            fill="none"
          />
          <circle cx="348" cy="350" r="6" fill="#E0454A" />
          <circle cx="406" cy="296" r="5" fill="#E0454A" fillOpacity="0.75" />
          <circle cx="442" cy="236" r="4" fill="#E0454A" fillOpacity="0.5" />
          <circle cx="456" cy="184" r="8" fill="#19181B" stroke="#E0454A" strokeWidth="2.5" />
          <g transform="translate(278 390) rotate(-32)">
            <ellipse cx="0" cy="12" rx="88" ry="54" fill="#08080A" fillOpacity="0.55" />
            <rect x="-64" y="-58" width="40" height="18" rx="6" fill="#2A292E" stroke="#626068" strokeWidth="1.5" />
            <rect x="24" y="-58" width="40" height="18" rx="6" fill="#2A292E" stroke="#626068" strokeWidth="1.5" />
            <rect x="-64" y="40" width="40" height="18" rx="6" fill="#2A292E" stroke="#626068" strokeWidth="1.5" />
            <rect x="24" y="40" width="40" height="18" rx="6" fill="#2A292E" stroke="#626068" strokeWidth="1.5" />
            <line x1="-44" y1="-40" x2="-44" y2="40" stroke="#6E6B66" strokeWidth="5" />
            <line x1="44" y1="-40" x2="44" y2="40" stroke="#6E6B66" strokeWidth="5" />
            <rect x="-74" y="-34" width="148" height="68" rx="16" fill="url(#p2-chassis)" />
            <rect x="-54" y="-20" width="76" height="40" rx="9" fill="#1D1C20" />
            <circle cx="38" cy="0" r="14" fill="#1D1C20" stroke="#E0454A" strokeWidth="2.5" />
            <rect x="64" y="-14" width="6" height="28" rx="3" fill="#E0454A" />
          </g>
        </svg>
      );

    case 'lidar-rig':
      return (
        <svg
          viewBox="0 0 560 700"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="p3-bg" cx="50%" cy="38%" r="70%">
              <stop offset="0%" stopColor="#242529" />
              <stop offset="100%" stopColor="#121215" />
            </radialGradient>
            <linearGradient id="p3-cyl" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#1E1E22" />
              <stop offset="28%" stopColor="#45444A" />
              <stop offset="52%" stopColor="#29282D" />
              <stop offset="82%" stopColor="#58565E" />
              <stop offset="100%" stopColor="#1A1A1D" />
            </linearGradient>
            <radialGradient id="p3-lens" cx="42%" cy="38%" r="58%">
              <stop offset="0%" stopColor="#60A5FA" stopOpacity="0.45" />
              <stop offset="45%" stopColor="#1E293B" />
              <stop offset="100%" stopColor="#090A0D" />
            </radialGradient>
          </defs>
          <rect width="560" height="700" fill="url(#p3-bg)" />
          <circle cx="280" cy="310" r="235" stroke="#F3F1EC" strokeOpacity="0.06" strokeWidth="1" />
          <circle
            cx="280"
            cy="310"
            r="185"
            stroke="#F3F1EC"
            strokeOpacity="0.08"
            strokeWidth="1"
            strokeDasharray="2 8"
          />
          <path d="M 280 265 L 62 178 A 240 240 0 0 1 498 178 Z" fill="#E0454A" fillOpacity="0.08" />
          <line x1="280" y1="265" x2="88" y2="195" stroke="#E0454A" strokeOpacity="0.45" strokeWidth="1.2" />
          <line x1="280" y1="265" x2="472" y2="195" stroke="#E0454A" strokeOpacity="0.45" strokeWidth="1.2" />
          <ellipse cx="280" cy="568" rx="165" ry="24" fill="#080809" fillOpacity="0.7" />
          <rect x="132" y="470" width="296" height="76" rx="16" fill="#232327" stroke="#47464C" strokeWidth="1.5" />
          <circle cx="204" cy="508" r="24" fill="#121215" stroke="#85817A" strokeWidth="2.5" />
          <circle cx="204" cy="508" r="15" fill="url(#p3-lens)" />
          <circle cx="198" cy="502" r="4" fill="#F3F1EC" fillOpacity="0.55" />
          <circle cx="356" cy="508" r="24" fill="#121215" stroke="#85817A" strokeWidth="2.5" />
          <circle cx="356" cy="508" r="15" fill="url(#p3-lens)" />
          <circle cx="350" cy="502" r="4" fill="#F3F1EC" fillOpacity="0.55" />
          <circle cx="280" cy="508" r="5" fill="#E0454A" />
          <rect
            x="174"
            y="218"
            width="212"
            height="224"
            rx="22"
            fill="url(#p3-cyl)"
            stroke="#55535B"
            strokeWidth="1.5"
          />
          <rect x="174" y="266" width="212" height="114" fill="#0B0B0E" />
          <rect x="174" y="266" width="212" height="4" fill="#E0454A" fillOpacity="0.75" />
          <rect x="174" y="376" width="212" height="2" fill="#F3F1EC" fillOpacity="0.16" />
          <rect x="214" y="282" width="18" height="82" rx="4" fill="#F3F1EC" fillOpacity="0.08" />
          <rect x="244" y="282" width="6" height="82" rx="3" fill="#F3F1EC" fillOpacity="0.14" />
          <circle cx="280" cy="323" r="28" fill="#19191E" stroke="#68666E" strokeWidth="1.5" />
          <circle cx="280" cy="323" r="14" fill="url(#p3-lens)" />
          <line
            x1="202"
            y1="234"
            x2="358"
            y2="234"
            stroke="#8C8984"
            strokeOpacity="0.45"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <line
            x1="202"
            y1="246"
            x2="358"
            y2="246"
            stroke="#8C8984"
            strokeOpacity="0.3"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <rect x="234" y="442" width="92" height="28" fill="#323136" />
        </svg>
      );

    case 'plc-cell':
      return (
        <svg
          viewBox="0 0 640 480"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="p4-bg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#232224" />
              <stop offset="100%" stopColor="#131214" />
            </linearGradient>
            <linearGradient id="p4-arm" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#F1EFEA" />
              <stop offset="100%" stopColor="#A19C94" />
            </linearGradient>
          </defs>
          <rect width="640" height="480" fill="url(#p4-bg)" />
          <rect
            x="52"
            y="44"
            width="536"
            height="392"
            rx="14"
            stroke="#F3F1EC"
            strokeOpacity="0.08"
            strokeWidth="1.5"
          />
          <rect x="86" y="346" width="468" height="42" rx="21" fill="#1B1A1D" stroke="#3E3D42" strokeWidth="1.5" />
          {[116, 176, 236, 296, 356, 416, 476, 524].map((cx) => (
            <circle key={cx} cx={cx} cy="367" r="11" fill="#2F2E33" />
          ))}
          <rect x="130" y="302" width="52" height="44" rx="6" fill="#35343A" stroke="#626067" strokeWidth="1.5" />
          <rect x="448" y="302" width="52" height="44" rx="6" fill="#E0454A" />
          <rect x="268" y="44" width="104" height="34" rx="6" fill="#2E2D32" stroke="#57555C" strokeWidth="1.5" />
          <path d="M 320 78 L 246 178" stroke="url(#p4-arm)" strokeWidth="24" strokeLinecap="round" />
          <path d="M 246 178 L 352 240" stroke="url(#p4-arm)" strokeWidth="20" strokeLinecap="round" />
          <path d="M 352 240 L 352 288" stroke="#3D3C42" strokeWidth="12" strokeLinecap="round" />
          <rect x="326" y="286" width="52" height="44" rx="6" fill="#EAE6DF" />
          <circle cx="352" cy="308" r="6" fill="#E0454A" />
          <circle cx="320" cy="78" r="16" fill="#1F1E22" stroke="#F1EFEA" strokeWidth="3" />
          <circle cx="246" cy="178" r="16" fill="#1F1E22" stroke="#F1EFEA" strokeWidth="3" />
          <circle cx="246" cy="178" r="5" fill="#E0454A" />
          <circle cx="352" cy="240" r="13" fill="#1F1E22" stroke="#F1EFEA" strokeWidth="2.5" />
        </svg>
      );
  }
}
