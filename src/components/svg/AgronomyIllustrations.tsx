import React from 'react';

interface HeroCrossSectionProps {
  moisture: number; // 30 to 100 (% FC)
  tillageDepth: number; // 15 to 35 (cm)
  temperature: number; // 8 to 32 (°C)
}

export const HeroFieldCrossSectionSVG: React.FC<HeroCrossSectionProps> = ({
  moisture,
  tillageDepth,
  temperature,
}) => {
  const isDry = moisture < 58;
  const isWaterlogged = moisture > 84;
  const leafColor = isDry ? '#D97706' : isWaterlogged ? '#65A30D' : '#059669';
  const leafSecondary = isDry ? '#B45309' : isWaterlogged ? '#84CC16' : '#0F5C4D';
  const soilTopY = 128;
  const plowLineY = soilTopY + Math.round(((tillageDepth - 15) / 20) * 46) + 28;
  const waterOpacity = Math.min(0.85, Math.max(0.15, (moisture - 25) / 80));
  const dropletCount = Math.round((moisture - 25) / 12);

  return (
    <svg
      viewBox="0 0 560 320"
      className="w-full h-auto select-none rounded-xl border border-slate-200 dark:border-slate-800 bg-gradient-to-b from-sky-50 to-white dark:from-[#0E1B22] dark:to-[#111C21]"
      role="img"
      aria-label="Soil moisture and root-zone irrigation cross section"
    >
      <defs>
        <linearGradient id="topsoilGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#6B4F35" stopOpacity="0.88" />
          <stop offset="100%" stopColor="#523A24" stopOpacity="0.95" />
        </linearGradient>
        <linearGradient id="subsoilGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3F2C1C" />
          <stop offset="100%" stopColor="#261B12" />
        </linearGradient>
        <linearGradient id="waterTint" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0284C7" stopOpacity={waterOpacity * 0.45} />
          <stop offset="100%" stopColor="#0369A1" stopOpacity={waterOpacity * 0.72} />
        </linearGradient>
      </defs>

      {/* Atmospheric Horizon & Sun */}
      <circle cx="485" cy="46" r="22" fill="#F59E0B" opacity={temperature > 24 ? 0.9 : 0.6} />
      <circle cx="485" cy="46" r="32" fill="#F59E0B" opacity="0.16" />

      {/* Irrigation Drip / Furrow Pipe */}
      <rect x="24" y="114" width="512" height="7" rx="3.5" fill="#0369A1" />
      {[100, 210, 320, 430].map((x) => (
        <g key={x}>
          <circle cx={x} cy="121" r="4" fill="#38BDF8" />
          {moisture >= 50 && (
            <path
              d={`M ${x} 125 Q ${x - 4} 135 ${x} 141 Q ${x + 4} 135 ${x} 125 Z`}
              fill="#0EA5E9"
              opacity={waterOpacity}
            />
          )}
        </g>
      ))}

      {/* Crops (3 healthy/stressed plants along the furrow) */}
      {[145, 275, 405].map((cx, idx) => (
        <g key={cx} transform={`translate(${cx}, 126)`}>
          {/* Stem */}
          <path
            d="M 0 0 Q -2 -34 0 -64"
            stroke={leafSecondary}
            strokeWidth="3.5"
            fill="none"
            strokeLinecap="round"
          />
          {/* Leaves */}
          <path
            d={isDry ? 'M 0 -28 Q -22 -24 -26 -10 Q -12 -14 0 -22' : 'M 0 -30 Q -26 -42 -30 -24 Q -14 -20 0 -25'}
            fill={leafColor}
          />
          <path
            d={isDry ? 'M 0 -40 Q 22 -34 26 -18 Q 12 -22 0 -32' : 'M 0 -42 Q 26 -54 30 -35 Q 14 -30 0 -36'}
            fill={leafSecondary}
          />
          <path
            d="M 0 -58 Q -14 -76 0 -86 Q 14 -76 0 -58 Z"
            fill={leafColor}
            opacity={idx === 1 ? 1 : 0.9}
          />
        </g>
      ))}

      {/* Soil Layers */}
      <rect x="0" y={soilTopY} width="560" height={plowLineY - soilTopY} fill="url(#topsoilGrad)" />
      <rect x="0" y={plowLineY} width="560" height={320 - plowLineY} fill="url(#subsoilGrad)" />

      {/* Moisture Saturation Overlay in Topsoil */}
      <rect x="0" y={soilTopY} width="560" height={plowLineY - soilTopY} fill="url(#waterTint)" />

      {/* Plow Line Boundary */}
      <line
        x1="0"
        y1={plowLineY}
        x2="560"
        y2={plowLineY}
        stroke="#F59E0B"
        strokeWidth="1.5"
        strokeDasharray="6 4"
      />

      {/* Plant Root Systems reaching down based on tillageDepth */}
      {[145, 275, 405].map((cx) => {
        const rootReach = plowLineY + 18;
        return (
          <g key={`root-${cx}`} stroke="#E2E8F0" strokeOpacity="0.72" fill="none" strokeLinecap="round">
            <path d={`M ${cx} ${soilTopY + 2} Q ${cx - 4} ${soilTopY + 35} ${cx - 2} ${rootReach}`} strokeWidth="2" />
            <path d={`M ${cx - 2} ${soilTopY + 18} Q ${cx - 24} ${soilTopY + 30} ${cx - 34} ${soilTopY + 52}`} strokeWidth="1.3" />
            <path d={`M ${cx - 1} ${soilTopY + 24} Q ${cx + 22} ${soilTopY + 38} ${cx + 32} ${soilTopY + 58}`} strokeWidth="1.3" />
            <path d={`M ${cx - 2} ${soilTopY + 46} Q ${cx - 16} ${soilTopY + 62} ${cx - 22} ${rootReach - 4}`} strokeWidth="1" />
          </g>
        );
      })}

      {/* Soil Pores: Water droplets (blue) vs Air pockets (white rings) */}
      {Array.from({ length: 12 }).map((_, i) => {
        const px = 42 + ((i * 45) % 490);
        const py = soilTopY + 18 + ((i * 29) % Math.max(24, plowLineY - soilTopY - 24));
        const isWaterPore = i < dropletCount * 2;
        return isWaterPore ? (
          <circle key={`pore-${i}`} cx={px} cy={py} r="4.5" fill="#38BDF8" opacity="0.85" />
        ) : (
          <circle
            key={`pore-${i}`}
            cx={px}
            cy={py}
            r="4.5"
            fill="none"
            stroke="#F8FAFC"
            strokeWidth="1.4"
            opacity="0.7"
          />
        );
      })}

      {/* Depth & Layer Labels */}
      <text
        x="16"
        y={soilTopY + 20}
        fill="#F8FAFC"
        fontSize="11"
        fontFamily="IBM Plex Mono, monospace"
        fontWeight="600"
      >
        0 – {tillageDepth} sm
      </text>
      <text
        x="430"
        y={plowLineY - 8}
        fill="#FCD34D"
        fontSize="10"
        fontFamily="IBM Plex Mono, monospace"
      >
        CHNS: {moisture}% · {temperature}°C
      </text>
    </svg>
  );
};

export const TopicDiagramSVG: React.FC<{ topicId: number }> = ({ topicId }) => {
  switch (topicId) {
    case 1:
      return (
        <svg viewBox="0 0 180 110" className="w-full h-full" aria-hidden="true">
          <circle cx="90" cy="55" r="36" fill="none" stroke="#0F5C4D" strokeWidth="2.5" strokeDasharray="6 4" />
          <circle cx="90" cy="19" r="10" fill="#0F5C4D" />
          <circle cx="122" cy="72" r="10" fill="#0369A1" />
          <circle cx="58" cy="72" r="10" fill="#D97706" />
          <path d="M 90 42 L 90 68 M 77 55 L 103 55" stroke="#0F5C4D" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 2:
      return (
        <svg viewBox="0 0 180 110" className="w-full h-full" aria-hidden="true">
          <circle cx="90" cy="55" r="16" fill="#0F5C4D" />
          {[0, 72, 144, 216, 288].map((deg, idx) => {
            const rad = (deg * Math.PI) / 180;
            const x = 90 + Math.cos(rad) * 36;
            const y = 55 + Math.sin(rad) * 34;
            const colors = ['#F59E0B', '#0369A1', '#10B981', '#0EA5E9', '#D97706'];
            return (
              <g key={deg}>
                <line x1="90" y1="55" x2={x} y2={y} stroke="#94A3B8" strokeWidth="1.5" />
                <circle cx={x} cy={y} r="9" fill={colors[idx]} />
              </g>
            );
          })}
        </svg>
      );
    case 3:
      return (
        <svg viewBox="0 0 180 110" className="w-full h-full" aria-hidden="true">
          <rect x="20" y="18" width="140" height="22" rx="4" fill="#3F2C1C" />
          <rect x="20" y="44" width="140" height="22" rx="4" fill="#6B4F35" />
          <rect x="20" y="70" width="140" height="22" rx="4" fill="#9A7B56" />
          <circle cx="55" cy="29" r="4" fill="#F59E0B" />
          <circle cx="85" cy="29" r="5" fill="#10B981" />
          <circle cx="115" cy="29" r="3.5" fill="#F59E0B" />
        </svg>
      );
    case 4:
      return (
        <svg viewBox="0 0 180 110" className="w-full h-full" aria-hidden="true">
          <rect x="22" y="25" width="136" height="14" rx="3" fill="#0369A1" opacity="0.8" />
          <rect x="22" y="42" width="136" height="44" rx="4" fill="#6B4F35" opacity="0.35" />
          {[45, 90, 135].map((x) => (
            <path key={x} d={`M ${x} 38 L ${x} 76 M ${x - 5} 70 L ${x} 78 L ${x + 5} 70`} stroke="#0284C7" strokeWidth="2" fill="none" />
          ))}
          <line x1="22" y1="88" x2="158" y2="88" stroke="#0F5C4D" strokeWidth="3" strokeDasharray="8 4" />
        </svg>
      );
    case 5:
      return (
        <svg viewBox="0 0 180 110" className="w-full h-full" aria-hidden="true">
          <rect x="30" y="20" width="120" height="70" rx="8" fill="none" stroke="#0369A1" strokeWidth="2" />
          <rect x="34" y="48" width="112" height="38" rx="4" fill="#0369A1" opacity="0.75" />
          <circle cx="62" cy="34" r="6" fill="none" stroke="#0F5C4D" strokeWidth="2" />
          <circle cx="90" cy="34" r="6" fill="none" stroke="#0F5C4D" strokeWidth="2" />
          <circle cx="118" cy="34" r="6" fill="none" stroke="#0F5C4D" strokeWidth="2" />
          <text x="90" y="72" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontFamily="IBM Plex Mono, monospace" fontWeight="600">
            60% H₂O / 40% O₂
          </text>
        </svg>
      );
    case 6:
      return (
        <svg viewBox="0 0 180 110" className="w-full h-full" aria-hidden="true">
          <path d="M 24 72 L 156 72" stroke="#6B4F35" strokeWidth="3" />
          <path d="M 48 34 L 78 34 L 96 70 L 66 70 Z" fill="#0F5C4D" opacity="0.85" />
          <path d="M 102 34 L 116 34 L 130 82 L 118 82 Z" fill="#D97706" />
          <circle cx="44" cy="84" r="4" fill="#6B4F35" />
          <circle cx="58" cy="86" r="3" fill="#6B4F35" />
          <circle cx="140" cy="85" r="4" fill="#6B4F35" />
        </svg>
      );
    case 7:
      return (
        <svg viewBox="0 0 180 110" className="w-full h-full" aria-hidden="true">
          <path d="M 24 44 Q 55 32 90 44 T 156 44" fill="none" stroke="#0F5C4D" strokeWidth="2.5" />
          <path d="M 24 68 L 156 68" stroke="#6B4F35" strokeWidth="2" strokeDasharray="4 4" />
          <path d="M 40 30 L 40 54 M 65 30 L 65 54 M 90 30 L 90 54 M 115 30 L 115 54 M 140 30 L 140 54" stroke="#0369A1" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 8:
      return (
        <svg viewBox="0 0 180 110" className="w-full h-full" aria-hidden="true">
          <rect x="52" y="18" width="16" height="68" rx="8" fill="none" stroke="#D97706" strokeWidth="2.5" />
          <rect x="57" y="42" width="6" height="38" rx="3" fill="#D97706" />
          <circle cx="60" cy="82" r="9" fill="#D97706" />
          <path d="M 118 28 C 118 28 138 52 138 66 A 20 20 0 1 1 98 66 C 98 52 118 28 118 28 Z" fill="#0369A1" opacity="0.85" />
        </svg>
      );
    case 9:
      return (
        <svg viewBox="0 0 180 110" className="w-full h-full" aria-hidden="true">
          <line x1="25" y1="30" x2="155" y2="30" stroke="#0F5C4D" strokeWidth="2.5" />
          <line x1="36" y1="26" x2="36" y2="86" stroke="#94A3B8" strokeWidth="2" />
          {[36, 52, 68, 84].map((y) => (
            <line key={y} x1="32" y1={y} x2="40" y2={y} stroke="#94A3B8" strokeWidth="1.5" />
          ))}
          <ellipse cx="75" cy="46" rx="6" ry="4" fill="#D97706" />
          <ellipse cx="110" cy="60" rx="8" ry="5" fill="#0F5C4D" />
          <ellipse cx="140" cy="76" rx="10" ry="6" fill="#0369A1" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 180 110" className="w-full h-full" aria-hidden="true">
          <rect x="34" y="20" width="112" height="70" rx="8" fill="none" stroke="#0F5C4D" strokeWidth="2" />
          <circle cx="66" cy="52" r="14" fill="#0F5C4D" opacity="0.2" stroke="#0F5C4D" strokeWidth="2" />
          <path d="M 60 52 L 65 57 L 74 47" fill="none" stroke="#0F5C4D" strokeWidth="2.5" strokeLinecap="round" />
          <rect x="92" y="42" width="40" height="6" rx="3" fill="#D97706" />
          <rect x="92" y="56" width="28" height="6" rx="3" fill="#0369A1" />
        </svg>
      );
  }
};
