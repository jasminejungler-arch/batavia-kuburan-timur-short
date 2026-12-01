import React from "react";
import { Img, staticFile } from "remotion";
import { H, W } from "./geo";
import { is3DTerrainEnv, ThreeTerrainBg } from "./ThreeTerrainBg";
import type { Beat } from "./types";

const INK = "#161616";

type Env = NonNullable<Beat["env"]>;
const PAL: Record<Env, { sky: [string, string]; far: string; mid: string; ground: string; groundDark: string }> = {
  desert: { sky: ["#8fc7e8", "#f6dcaa"], far: "#e0b878", mid: "#d6a35c", ground: "#e8c27e", groundDark: "#c99a55" },
  field: { sky: ["#72b6e6", "#dff0f7"], far: "#86ae72", mid: "#5e9144", ground: "#82b058", groundDark: "#5c863a" },
  beach: { sky: ["#64b2e6", "#e4f4fb"], far: "#3d8fb0", mid: "#55a8c4", ground: "#eed9a4", groundDark: "#d4bb80" },
  sea: { sky: ["#5d9dd0", "#d7ecf6"], far: "#2b688a", mid: "#357a9e", ground: "#2c7498", groundDark: "#1f5672" },
  snow: { sky: ["#a8c4dc", "#eef3f7"], far: "#c9d6e2", mid: "#dfe7ee", ground: "#f3f6f9", groundDark: "#cfdae4" },
  palace: { sky: ["#b98245", "#e2bd7e"], far: "#9a6632", mid: "#7c4c22", ground: "#8b5a2b", groundDark: "#5c3918" },
  pendopo: { sky: ["#5c341d", "#9e6a3a"], far: "#6e4226", mid: "#522e18", ground: "#9e7b52", groundDark: "#6e5130" },
  yuan_hall: { sky: ["#4c1215", "#7a1d1f"], far: "#5a1417", mid: "#8c1e22", ground: "#4a1719", groundDark: "#2d0c0e" },
  banda_island: { sky: ["#3a95cc", "#d8f2f5"], far: "#2d7c8e", mid: "#2b6b3e", ground: "#5c8c3c", groundDark: "#2f531d" },
  banda_council: { sky: ["#3e94c8", "#f3dfb8"], far: "#2d7d94", mid: "#5c3b20", ground: "#8f6a42", groundDark: "#523a20" },
  banda_mountain: { sky: ["#1f2c3c", "#6c7682"], far: "#2d3a46", mid: "#22342c", ground: "#354634", groundDark: "#18231a" },
  hoorn_square: { sky: ["#4e6785", "#d4dde6"], far: "#6c594b", mid: "#7e4632", ground: "#857f74", groundDark: "#504c45" },
  ming_sea: { sky: ["#134e8c", "#f2e5c4"], far: "#1b6a8c", mid: "#5c341a", ground: "#7d4f28", groundDark: "#452912" },
  ming_court: { sky: ["#541418", "#8c1f24"], far: "#61161a", mid: "#9c2228", ground: "#4f201e", groundDark: "#240c0c" },
  sampokong_temple: { sky: ["#245d96", "#f5dcb0"], far: "#2a6e44", mid: "#9e1f24", ground: "#a8987e", groundDark: "#695d4c" },
  ming_shipyard: { sky: ["#131826", "#c47a4e"], far: "#363038", mid: "#422c20", ground: "#4f3a2c", groundDark: "#221814" },
  amsterdam_canal: { sky: ["#2865a3", "#e6f2fa"], far: "#4e7a96", mid: "#8c5c42", ground: "#8b8478", groundDark: "#544f47" },
  batavia_canal: { sky: ["#3d6b6e", "#dfd4a8"], far: "#5c6e54", mid: "#63543a", ground: "#7d7258", groundDark: "#423c2c" },
  jayakarta_fire: { sky: ["#1a0c0c", "#e87830"], far: "#4a1c14", mid: "#361812", ground: "#4a3224", groundDark: "#1c120d" },
  ciliwung_sugar: { sky: ["#3e708c", "#e8d6b0"], far: "#6e5c42", mid: "#5c482c", ground: "#785d3c", groundDark: "#3d2e1c" },
  batavia_plague: { sky: ["#0a1414", "#4b6148"], far: "#263628", mid: "#1d291f", ground: "#323b2d", groundDark: "#141a13" },
  weltevreden_hill: { sky: ["#1f6fb8", "#f2f5e6"], far: "#3d7a3e", mid: "#5c8c42", ground: "#6f9446", groundDark: "#3c5924" },
  jakarta_flood: { sky: ["#0b1424", "#5e6a78"], far: "#22344d", mid: "#1b2838", ground: "#2c3642", groundDark: "#121820" },
  manhattan_colonial: { sky: ["#6fa9d4", "#e6dec8"], far: "#4e7a96", mid: "#8c6d4e", ground: "#8f7a5a", groundDark: "#64533a" },
  manhattan_modern: { sky: ["#16223d", "#c86d44"], far: "#233354", mid: "#1c2a44", ground: "#22304a", groundDark: "#10192b" },
  treaty_hall: { sky: ["#4a3220", "#7c5838"], far: "#5a3c24", mid: "#422b18", ground: "#694729", groundDark: "#3a2412" },
  dark_banda: { sky: ["#141e2b", "#404b58"], far: "#232e3c", mid: "#1f3028", ground: "#2b372a", groundDark: "#141b15" },
  throne: { sky: ["#541f1f", "#8a4232"], far: "#662828", mid: "#7a3630", ground: "#781f24", groundDark: "#4e1216" },
  battlefield: { sky: ["#5a4038", "#d69458"], far: "#786250", mid: "#5e4b3c", ground: "#7d5d3d", groundDark: "#4a3520" },
  city: { sky: ["#80bbe3", "#e8f2f6"], far: "#b9b2a2", mid: "#a79b86", ground: "#b8a88a", groundDark: "#968568" },
  forest: { sky: ["#6aaad6", "#d2ead2"], far: "#3f6f46", mid: "#2d5a34", ground: "#4f7e34", groundDark: "#2b4d1b" },
  night: { sky: ["#0c1933", "#243963"], far: "#192848", mid: "#213358", ground: "#293954", groundDark: "#1a253a" },
  tent: { sky: ["#c9ad7a", "#e8d2a2"], far: "#b8975e", mid: "#a8874e", ground: "#8a6a3e", groundDark: "#6e532e" },
};

/** Pro-animator multi-layered botanical Nutmeg tree with swaying canopy, bark grain & split golden nutmeg pods. */
const NutmegTree: React.FC<{ x: number; y: number; scale?: number; t: number; seed: number; dark?: boolean }> = ({
  x,
  y,
  scale = 1,
  t,
  seed,
  dark = false,
}) => {
  const sway = Math.sin(t * 1.45 + seed * 1.7) * 2.2;
  const bark = dark ? "#2a1e16" : "#5e3b1f";
  const barkHi = dark ? "#3b2c20" : "#80542f";
  const leafDeep = dark ? "#14241a" : "#1f5228";
  const leafMid = dark ? "#1d3324" : "#2e7334";
  const leafHi = dark ? "#274430" : "#4ea13f";
  const fruitCol = dark ? "#a87e28" : "#f0be3c";
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {/* Grounded shadow pool under tree */}
      <ellipse cx={4} cy={6} rx={72} ry={16} fill="#000" opacity={0.28} />
      {/* Tapered curved trunk + forks */}
      <path d="M -22 4 Q -14 -85 -10 -185 L 14 -185 Q 16 -85 24 4 Z" fill={bark} stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
      <path d="M -12 -6 Q -7 -85 -4 -175" fill="none" stroke={barkHi} strokeWidth={6} strokeLinecap="round" opacity={0.55} />
      <path d="M -6 -145 L -46 -196 L -34 -204 L 4 -156 Z" fill={bark} stroke={INK} strokeWidth={3} />
      <path d="M 6 -152 L 48 -198 L 36 -206 L -2 -162 Z" fill={bark} stroke={INK} strokeWidth={3} />
      {/* Swaying multi-tier dappled tropical foliage crown */}
      <g transform={`translate(0 -180) rotate(${sway}) translate(0 180)`}>
        {/* Deep shadow under-canopy */}
        <ellipse cx={-56} cy={-196} rx={58} ry={46} fill={leafDeep} stroke={INK} strokeWidth={3.5} />
        <ellipse cx={58} cy={-192} rx={56} ry={44} fill={leafDeep} stroke={INK} strokeWidth={3.5} />
        <ellipse cx={0} cy={-184} rx={74} ry={50} fill={leafDeep} stroke={INK} strokeWidth={3.5} />
        {/* Rich mid foliage clusters */}
        <circle cx={-48} cy={-224} r={54} fill={leafMid} stroke={INK} strokeWidth={3.5} />
        <circle cx={46} cy={-220} r={52} fill={leafMid} stroke={INK} strokeWidth={3.5} />
        <circle cx={0} cy={-258} r={66} fill={leafMid} stroke={INK} strokeWidth={3.5} />
        {/* Sunlit upper leaf crown highlights */}
        <path d="M -78 -232 Q -52 -268 -16 -248 Q -42 -224 -78 -232 Z" fill={leafHi} opacity={0.85} />
        <path d="M -38 -278 Q 2 -320 46 -272 Q 6 -254 -38 -278 Z" fill={leafHi} opacity={0.9} />
        <path d="M 16 -238 Q 52 -262 82 -226 Q 48 -210 16 -238 Z" fill={leafHi} opacity={0.75} />
        {/* Hanging split golden nutmeg pods with crimson mace seeds */}
        {[
          [-38, -206],
          [34, -200],
          [-6, -242],
          [16, -268],
        ].map(([nx, ny], idx) => (
          <g key={idx} transform={`translate(${nx} ${ny})`}>
            <line x1={0} y1={-12} x2={0} y2={-4} stroke={bark} strokeWidth={2.5} />
            <circle cx={0} cy={2} r={9.5} fill={fruitCol} stroke={INK} strokeWidth={2.5} />
            <ellipse cx={0} cy={3} rx={4} ry={5.5} fill="#8c261c" />
            <circle cx={-2.5} cy={-1} r={2} fill="#fff4bd" opacity={0.8} />
          </g>
        ))}
      </g>
    </g>
  );
};

/** Graceful swaying coastal Banda coconut palm for outer depth framing. */
const CoastalPalm: React.FC<{ x: number; y: number; flip?: number; scale?: number; t: number; seed: number; dark?: boolean }> = ({
  x,
  y,
  flip = 1,
  scale = 1,
  t,
  seed,
  dark = false,
}) => {
  const sway = Math.sin(t * 1.9 + seed * 2.1) * (dark ? 4.8 : 2.6);
  const trunkCol = dark ? "#1b1d1c" : "#6b4728";
  const frondDark = dark ? "#111e18" : "#215a2a";
  const frondLit = dark ? "#1d3127" : "#3a8538";
  return (
    <g transform={`translate(${x} ${y}) scale(${flip * scale} ${scale})`}>
      {/* Curved ringed palm trunk */}
      <path d="M -14 10 Q 12 -110 56 -248 L 70 -244 Q 32 -106 12 10 Z" fill={trunkCol} stroke={INK} strokeWidth={3.5} />
      {/* Swaying palm frond crown */}
      <g transform={`translate(62 -246) rotate(${sway})`}>
        {[-145, -100, -55, -12, 28, 70].map((ang, i) => (
          <g key={i} transform={`rotate(${ang})`}>
            <path
              d="M 0 0 Q 54 -34 118 -4 Q 68 -8 0 12 Z"
              fill={i % 2 === 0 ? frondLit : frondDark}
              stroke={INK}
              strokeWidth={3}
              strokeLinejoin="round"
            />
          </g>
        ))}
        <circle cx={-6} cy={8} r={9} fill={dark ? "#201a12" : "#5c3b1c"} stroke={INK} strokeWidth={2.5} />
        <circle cx={8} cy={12} r={9} fill={dark ? "#201a12" : "#6c4622"} stroke={INK} strokeWidth={2.5} />
      </g>
    </g>
  );
};

/** Distant 17th-century Maluku kora-kora / Nusantara sailing spice boat gliding over the 3D Banda Sea. */
const DistantShip: React.FC<{ x: number; y: number; scale?: number; flip?: number; t: number; tint?: string }> = ({
  x,
  y,
  scale = 1,
  flip = 1,
  t,
  tint = "#f4e5c0",
}) => {
  const bob = Math.sin(t * 2.2 + x * 0.02) * 3.2;
  const rock = Math.sin(t * 1.6 + x * 0.01) * 2.5;
  return (
    <g transform={`translate(${x} ${y + bob}) scale(${flip * scale} ${scale}) rotate(${rock})`} opacity={0.86}>
      {/* Subtle water wake shimmer */}
      <ellipse cx={0} cy={18} rx={48} ry={5} fill="#e8f7fa" opacity={0.4} />
      <path d="M -42 2 L -28 16 L 30 16 L 44 -2 L 32 4 L -32 4 Z" fill="#4f2e17" stroke={INK} strokeWidth={2.5} />
      <line x1={-2} y1={4} x2={-2} y2={-58} stroke="#361e0e" strokeWidth={3.5} />
      <path d="M -4 -52 Q 28 -30 34 -4 L -4 -6 Z" fill={tint} stroke="#361e0e" strokeWidth={2.5} />
      <path d="M -6 -44 Q -24 -26 -28 -6 L -6 -6 Z" fill={tint} opacity={0.88} stroke="#361e0e" strokeWidth={2} />
    </g>
  );
};

/** Pro layered hybrid 3D Three.js + 2.5D multi-plane parallax diorama engine. */
export const SceneBg: React.FC<{ env: Env; t: number; bgImage?: string }> = ({ env, t, bgImage }) => {
  const p = PAL[env];
  const groundY = H * 0.61;
  const ct = Math.min(t, 8.0);
  // 5-plane 2.5D parallax speeds
  const far = -ct * 7;
  const mid = -ct * 18;
  const near = -ct * 28;
  const fg = -ct * 44;

  if (bgImage) {
    return (
      <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
        <Img
          src={staticFile(bgImage)}
          style={{ width: "100%", height: "100%", objectFit: "cover", filter: "blur(3px) saturate(1.06)", transform: `scale(${1.08 + ct * 0.008})` }}
        />
      </div>
    );
  }

  const has3D = is3DTerrainEnv(env);
  const interior = env === "palace" || env === "pendopo" || env === "yuan_hall" || env === "ming_court" || env === "treaty_hall" || env === "throne" || env === "tent";
  const isJavaneseHall = env === "pendopo" || env === "palace";
  const isYuanHall = env === "yuan_hall";
  const isMingCourt = env === "ming_court";
  const isTreatyHall = env === "treaty_hall";
  const isHoorn = env === "hoorn_square";
  const pushScale = isHoorn || isTreatyHall || isMingCourt ? 1 + ct * 0.011 : 1;

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", backgroundColor: p.sky[0] }}>
      {/* === LAYER 0: TRUE 3D THREE.JS SCULPTED VOLCANIC MOUNTAINS, CALDERA STEAM & ANIMATED 3D OCEAN === */}
      {has3D && <ThreeTerrainBg env={env} t={t} />}

      {/* === LAYERS 1–5: 2.5D MULTI-PLANE PARALLAX DIORAMA, BOTANICAL TREES, ARCHITECTURE & ATMOSPHERE === */}
      <svg
        width={W}
        height={H}
        style={{
          position: "absolute",
          inset: 0,
          transform: pushScale > 1 ? `scale(${pushScale})` : undefined,
          transformOrigin: "50% 48%",
        }}
      >
        <defs>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={p.sky[0]} />
            <stop offset="100%" stopColor={p.sky[1]} />
          </linearGradient>
          <linearGradient id="grd" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={p.ground} />
            <stop offset="55%" stopColor={p.groundDark} />
            <stop offset="100%" stopColor="#141816" />
          </linearGradient>
          <linearGradient id="sunbeam" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fff3c4" stopOpacity={0.30} />
            <stop offset="100%" stopColor="#fff3c4" stopOpacity={0} />
          </linearGradient>
          <linearGradient id="hoornRay" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f5f8ff" stopOpacity={0.28} />
            <stop offset="100%" stopColor="#f5f8ff" stopOpacity={0} />
          </linearGradient>
          <linearGradient id="shoreBlend" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={p.ground} stopOpacity={0} />
            <stop offset="100%" stopColor={p.ground} stopOpacity={0.96} />
          </linearGradient>
          <radialGradient id="sceneVignette" cx="50%" cy="46%" r="74%">
            <stop offset="56%" stopColor="#000" stopOpacity={0} />
            <stop offset="100%" stopColor="#000" stopOpacity={0.42} />
          </radialGradient>
          <filter id="soft">
            <feGaussianBlur stdDeviation={2.8} />
          </filter>
          <filter id="farBlur">
            <feGaussianBlur stdDeviation={6} />
          </filter>
          <filter id="fgBokeh">
            <feGaussianBlur stdDeviation={4.5} />
          </filter>
        </defs>

        {/* Draw flat sky ONLY when 3D Three.js sky dome isn't rendering */}
        {!has3D && <rect width={W} height={H} fill="url(#sky)" />}

        {/* Sky details for non-3D exteriors */}
        {!interior && !has3D && (
          <g>
            <circle cx={W * 0.78} cy={H * 0.16} r={145} fill={isHoorn ? "#ffffff" : "#fff7cc"} opacity={isHoorn ? 0.22 : 0.20} />
            <circle cx={W * 0.78} cy={H * 0.16} r={env === "night" ? 56 : isHoorn ? 62 : 78} fill={env === "night" ? "#f4f1d0" : "#fff6c8"} opacity={0.92} />
            {env !== "night" &&
              [0, 1, 2, 3].map((i) => {
                const cx = ((i * 340 + t * (14 + i * 5)) % (W + 380)) - 190;
                const cy = 165 + i * 95;
                return (
                  <g key={i} transform={`translate(${cx} ${cy})`} opacity={isHoorn ? 0.56 : 0.65} fill={isHoorn ? "#e7edf2" : "#fffef8"}>
                    <ellipse cx={0} cy={0} rx={125} ry={36} />
                    <ellipse cx={-56} cy={9} rx={78} ry={26} />
                    <ellipse cx={58} cy={11} rx={74} ry={25} />
                  </g>
                );
              })}
          </g>
        )}

        {/* === BANDA ISLAND (OVER 3D GUNUNG API BANDA + 3D OCEAN) === */}
        {env === "banda_island" && (
          <g>
            {/* Distant sailing Nusantara spice junks gliding over 3D Banda Sea */}
            <DistantShip x={205 + far * 1.4} y={groundY - 125} scale={0.78} flip={1} t={t} />
            <DistantShip x={895 - far * 1.1} y={groundY - 148} scale={0.62} flip={-1} t={t} tint="#efe0b4" />
            {/* Wheeling distant tropical seabirds */}
            {[0, 1, 2].map((i) => {
              const bx = 240 + i * 260 + t * (28 + i * 6);
              const by = 290 + i * 42 + Math.sin(t * 3 + i) * 14;
              const wing = Math.sin(t * 7 + i * 2) * 8;
              return (
                <path
                  key={i}
                  d={`M ${bx - 16} ${by + wing} Q ${bx - 6} ${by - 8} ${bx} ${by} Q ${bx + 6} ${by - 8} ${bx + 16} ${by + wing}`}
                  fill="none"
                  stroke="#1f343c"
                  strokeWidth={3.2}
                  strokeLinecap="round"
                  opacity={0.65}
                />
              );
            })}
            {/* Soft volumetric golden crepuscular sunbeams starting cleanly above frame */}
            <polygon points={`690,-30 980,-30 520,${groundY} 220,${groundY}`} fill="url(#sunbeam)" opacity={0.55} filter="url(#farBlur)" />
            {/* Seamless shoreline rocky bank transitioning 3D sea -> foreground grove */}
            <rect x={0} y={groundY - 42} width={W} height={46} fill="url(#shoreBlend)" />
            {/* Midground lush sculpted nutmeg trees flanking Gunung Api cleanly (center open for volcano!) */}
            <NutmegTree x={115 + mid * 0.65} y={groundY + 18} scale={1.06} t={t} seed={1} />
            <NutmegTree x={968 + mid * 0.65} y={groundY + 14} scale={1.02} t={t} seed={2} />
            <NutmegTree x={275 + mid * 0.4} y={groundY - 6} scale={0.76} t={t} seed={3} />
            <NutmegTree x={818 + mid * 0.4} y={groundY - 8} scale={0.74} t={t} seed={4} />
            {/* Closer swaying coastal coconut palms framing outer edges */}
            <CoastalPalm x={-18 + near * 0.55} y={groundY + 40} flip={1} scale={1.25} t={t} seed={1} />
            <CoastalPalm x={W + 18 + near * 0.55} y={groundY + 35} flip={-1} scale={1.22} t={t} seed={2} />
          </g>
        )}

        {/* === BANDA COUNCIL PAVILION (BALAI ORANG KAYA OVER 3D GOLDEN-HOUR GUNUNG API BANDA) === */}
        {env === "banda_council" && (
          <g>
            {/* Distant trading ships anchored in golden-hour 3D Banda harbour */}
            <DistantShip x={265 + far * 1.2} y={groundY - 122} scale={0.82} flip={1} t={t} tint="#ffefc2" />
            <DistantShip x={815 - far * 0.9} y={groundY - 135} scale={0.70} flip={-1} t={t} tint="#f7deb0" />
            {/* Warm golden-hour atmospheric shafts pouring under pavilion eaves */}
            <polygon points={`220,${H * 0.16} 460,${H * 0.16} 660,${groundY} 340,${groundY}`} fill="url(#sunbeam)" />
            <polygon points={`610,${H * 0.16} 840,${H * 0.16} 1020,${groundY} 720,${groundY}`} fill="url(#sunbeam)" opacity={0.75} />
            {/* Carved timber railing overlooking the 3D Banda bay */}
            <rect x={0} y={groundY - 48} width={W} height={14} fill="#5e371b" stroke="#291508" strokeWidth={3.5} />
            {Array.from({ length: 13 }).map((_, i) => (
              <rect key={i} x={i * 92 + 12 + mid * 0.25} y={groundY - 36} width={14} height={38} fill="#4d2c15" stroke="#241206" strokeWidth={2.5} />
            ))}
            {/* Open-air carved Maluku wooden pavilion roof + timber rafters */}
            <path d={`M 0 0 L ${W} 0 L ${W} ${H * 0.155} Q ${W * 0.5} ${H * 0.205} 0 ${H * 0.155} Z`} fill="#4d2b14" stroke="#231207" strokeWidth={5} />
            <path d={`M 0 ${H * 0.14} Q ${W * 0.5} ${H * 0.19} ${W} ${H * 0.14}`} fill="none" stroke="#8c5426" strokeWidth={6} />
            <path d={`M 0 ${H * 0.158} Q ${W * 0.5} ${H * 0.208} ${W} ${H * 0.158}`} fill="none" stroke="#E8B838" strokeWidth={7} />
            {/* Carved Maluku teakwood pillars with gold woven trim */}
            {[96, W - 96].map((px, i) => (
              <g key={i} transform={`translate(${px + near * 0.2} 0)`}>
                <rect x={-30} y={H * 0.145} width={60} height={groundY - H * 0.145} fill="#5e361a" stroke="#241307" strokeWidth={4} />
                <rect x={-20} y={H * 0.145} width={14} height={groundY - H * 0.145} fill="#82502c" opacity={0.55} />
                <rect x={-38} y={H * 0.175} width={76} height={22} rx={4} fill="#D8A63A" stroke="#241307" strokeWidth={3} />
                <rect x={-38} y={groundY - 44} width={76} height={44} rx={4} fill="#726554" stroke="#241307" strokeWidth={3.5} />
              </g>
            ))}
            {/* Gently swaying Maluku brass oil lamps */}
            {[W * 0.27, W * 0.73].map((lx, i) => {
              const swing = Math.sin(t * 1.5 + i * 2.1) * 3.5;
              return (
                <g key={i} transform={`translate(${lx} ${H * 0.175}) rotate(${swing})`}>
                  <line x1={0} y1={0} x2={0} y2={112} stroke="#241207" strokeWidth={4.5} />
                  <circle cx={0} cy={126} r={48} fill="#ffdf7a" opacity={0.24} />
                  <path d="M -22 112 L 22 112 L 15 134 L -15 134 Z" fill="#D8A63A" stroke={INK} strokeWidth={3.5} />
                </g>
              );
            })}
          </g>
        )}

        {/* === BANDA MOUNTAIN REFUGE (OVER TOWERING 3D MISTY VOLCANIC PEAKS) === */}
        {env === "banda_mountain" && (
          <g>
            {/* Layered drifting valley mist ribbons cutting across the 3D volcano base */}
            {[0, 1, 2].map((i) => (
              <ellipse
                key={i}
                cx={((i * 440 + t * (24 + i * 10)) % (W + 460)) - 230}
                cy={groundY - 120 - i * 85}
                rx={310}
                ry={48}
                fill="#b8c9d6"
                opacity={0.24}
                filter="url(#farBlur)"
              />
            ))}
            {/* Midground dark hillside ridge & gnarled mountain trees moving in 2.5D parallax */}
            <path
              d={`M -60 ${groundY + 12} Q ${W * 0.25 + mid * 0.4} ${groundY - 95} ${W * 0.54 + mid * 0.4} ${groundY - 38} Q ${W * 0.82 + mid * 0.4} ${groundY - 105} ${W + 60} ${groundY + 12} Z`}
              fill="#1b2a22"
              opacity={0.82}
            />
            <NutmegTree x={92 + mid * 0.7} y={groundY + 18} scale={0.96} t={t} seed={5} dark />
            <NutmegTree x={985 + mid * 0.7} y={groundY + 16} scale={0.94} t={t} seed={6} dark />
            <CoastalPalm x={-16 + near * 0.6} y={groundY + 34} flip={1} scale={1.15} t={t} seed={3} dark />
            <CoastalPalm x={W + 16 + near * 0.6} y={groundY + 34} flip={-1} scale={1.15} t={t} seed={4} dark />
          </g>
        )}

        {/* === SOMBER DARK BANDA (OVER 3D STORMY VOLCANO + GLOWING CALDERA + 3D DARK SEA) === */}
        {env === "dark_banda" && (
          <g>
            {/* Drifting low storm sea-mist */}
            {[0, 1].map((i) => (
              <ellipse
                key={i}
                cx={((i * 560 + t * 26) % (W + 520)) - 260}
                cy={groundY - 55 - i * 45}
                rx={320}
                ry={52}
                fill="#5e7282"
                opacity={0.22}
                filter="url(#farBlur)"
              />
            ))}
            {/* Storm-bent silhouetted palms flanking outer margins */}
            <CoastalPalm x={-22 + near * 0.55} y={groundY + 40} flip={1} scale={1.25} t={t} seed={7} dark />
            <CoastalPalm x={W + 22 + near * 0.55} y={groundY + 40} flip={-1} scale={1.22} t={t} seed={8} dark />
            {/* Dual-depth diagonal tropical storm rain (far subtle + near sharper) */}
            {Array.from({ length: 28 }).map((_, i) => {
              const rx = (i * 119 + t * 65) % (W + 80) - 40;
              const ry = (i * 181 + t * 390) % (groundY + 120);
              return <line key={`far_${i}`} x1={rx} y1={ry} x2={rx - 14} y2={ry + 42} stroke="#8ba6bc" strokeOpacity={0.20} strokeWidth={2} />;
            })}
            {Array.from({ length: 18 }).map((_, i) => {
              const rx = (i * 167 + t * 115) % (W + 100) - 50;
              const ry = (i * 223 + t * 560) % H;
              return <line key={`near_${i}`} x1={rx} y1={ry} x2={rx - 22} y2={ry + 68} stroke="#bdd4e6" strokeOpacity={0.30} strokeWidth={2.8} />;
            })}
          </g>
        )}

        {/* === BATTLEFIELD (1609 BANDA COASTAL BASTION OVER 3D FIERY-DUSK VOLCANO) === */}
        {env === "battlefield" && (
          <g>
            {/* Silhouetted 17th-century volcanic-stone Fort Nassau coastal wall & palisade */}
            <g transform={`translate(${W * 0.5 + mid * 0.45} ${groundY + 6})`} fill="#3b261c" stroke="#1c110c" strokeWidth={4}>
              <rect x={-560} y={-112} width={340} height={112} />
              <rect x={220} y={-112} width={340} height={112} />
              {/* Stone battlements / crenellations */}
              {[-540, -470, -400, -330, -260, 240, 310, 380, 450, 520].map((bx) => (
                <rect key={bx} x={bx} y={-140} width={44} height={28} />
              ))}
              {/* Central bastion arch */}
              <path d="M -220 0 L -220 -158 L -110 -158 L -110 0 Z" />
              <path d="M 110 0 L 110 -158 L 220 -158 L 220 0 Z" />
            </g>
            {/* Billowing battle smoke plumes */}
            {[0, 1, 2, 3].map((i) => {
              const sx = W * (0.14 + i * 0.24) + mid * 0.8;
              const sy = H * 0.52 - ((t * 24 + i * 38) % 100);
              return <circle key={i} cx={sx} cy={sy} r={95 + (i % 2) * 35} fill="#4f4038" opacity={0.38} filter="url(#farBlur)" />;
            })}
            {/* Rising glowing embers */}
            {Array.from({ length: 20 }).map((_, i) => (
              <circle
                key={i}
                cx={(i * 151 + t * 68) % W}
                cy={groundY + 60 - ((t * 78 + i * 67) % (H * 0.58))}
                r={2.5 + (i % 4)}
                fill="#ffae34"
                opacity={0.82}
              />
            ))}
          </g>
        )}

        {/* === HOORN TOWN SQUARE, NETHERLANDS (PRO 2.5D MULTI-PLANE PARALLAX + VOLUMETRIC LIGHT RAYS) === */}
        {isHoorn && (
          <g>
            {/* Distant Hoorn church steeple & canal rooftops (far plane) */}
            <g transform={`translate(${far * 0.7} ${groundY})`} fill="#54606e" opacity={0.55}>
              <rect x={360} y={-240} width={110} height={240} />
              <polygon points="400,-240 415,-390 430,-240" />
              <rect x={600} y={-215} width={120} height={215} />
              <polygon points="600,-215 660,-280 720,-215" />
            </g>
            {/* Volumetric diagonal Northern European light shafts framing the statue */}
            <polygon points={`660,-30 930,-30 590,${groundY} 300,${groundY}`} fill="url(#hoornRay)" filter="url(#farBlur)" />
            <polygon points={`320,-30 530,-30 240,${groundY} 50,${groundY}`} fill="url(#hoornRay)" opacity={0.55} filter="url(#farBlur)" />
            {/* Mid-far 17th-century Dutch brick stepped-gable houses of Hoorn */}
            {[
              [82, 335, 178, "#8c3d2a"],
              [268, 405, 168, "#c9a774"],
              [812, 395, 170, "#9b4730"],
              [998, 325, 182, "#b58e60"],
            ].map(([hx, hh, hw, col], i) => (
              <g key={i} transform={`translate(${Number(hx) + mid * 0.35} ${groundY})`} stroke="#281c14" strokeWidth={4}>
                <rect x={-Number(hw) / 2} y={-Number(hh)} width={Number(hw)} height={Number(hh)} fill={String(col)} />
                {/* Subtle brick cornice bands */}
                <line x1={-Number(hw) / 2} y1={-Number(hh) + 125} x2={Number(hw) / 2} y2={-Number(hh) + 125} stroke="#e8dcc0" strokeWidth={5} opacity={0.7} />
                <polygon
                  points={`${-Number(hw) / 2},${-Number(hh)} ${-Number(hw) / 2 + 24},${-Number(hh) - 44} ${Number(hw) / 2 - 24},${-Number(hh) - 44} ${Number(hw) / 2},${-Number(hh)}`}
                  fill="#562519"
                />
                <rect x={-28} y={-Number(hh) - 76} width={56} height={34} fill={String(col)} />
                {/* Warm mullioned Dutch windows */}
                {[-36, 36].map((wx) =>
                  [-Number(hh) + 52, -Number(hh) + 168].map((wy, j) => (
                    <g key={`${wx}_${j}`}>
                      <rect x={wx - 17} y={wy} width={34} height={66} rx={3} fill={j === 1 ? "#f7df99" : "#dce4ea"} strokeWidth={3} />
                      <line x1={wx} y1={wy} x2={wx} y2={wy + 66} stroke="#281c14" strokeWidth={2.5} />
                      <line x1={wx - 17} y1={wy + 33} x2={wx + 17} y2={wy + 33} stroke="#281c14" strokeWidth={2.5} />
                    </g>
                  ))
                )}
              </g>
            ))}
            {/* Historic iron Dutch street lanterns flanking plaza */}
            {[355, 725].map((lx, i) => (
              <g key={i} transform={`translate(${lx + mid * 0.55} ${groundY})`}>
                <rect x={-5} y={-230} width={10} height={230} fill="#25292d" />
                <circle cx={0} cy={-246} r={34} fill="#ffe49c" opacity={0.25} />
                <polygon points="-14,-228 14,-228 18,-256 -18,-256" fill="#ffebad" stroke="#1e2226" strokeWidth={3} />
                <polygon points="-20,-256 0,-272 20,-256" fill="#1e2226" />
              </g>
            ))}
            {/* Central Monumental Stone Pedestal & Bronze Statue of Jan Pieterszoon Coen (Roode Steen, Hoorn) */}
            <g transform={`translate(${W * 0.5 + near * 0.12} ${groundY + 14})`} stroke="#1a1c1e" strokeWidth={4.5} strokeLinejoin="round">
              <circle cx={0} cy={-385} r={215} fill="#fff6da" opacity={0.22} stroke="none" />
              {/* Stepped granite plinth with beveled moldings */}
              <rect x={-132} y={-24} width={264} height={24} rx={4} fill="#767066" />
              <rect x={-114} y={-50} width={228} height={26} rx={4} fill="#8a8478" />
              <rect x={-86} y={-250} width={172} height={200} rx={4} fill="#a39c8e" />
              <rect x={-86} y={-250} width={28} height={200} fill="#bab3a4" stroke="none" opacity={0.55} />
              <rect x={-100} y={-268} width={200} height={22} rx={3} fill="#bcb5a6" />
              {/* Engraved bronze plaque */}
              <rect x={-64} y={-198} width={128} height={96} rx={4} fill="#4d483f" stroke="#2c2924" strokeWidth={3} />
              <text y={-154} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={900} fontSize={26} fill="#efe4c6" stroke="none">
                J.P. COEN
              </text>
              <text y={-122} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={700} fontSize={18} fill="#d4c7a6" stroke="none">
                HOORN · 1893
              </text>
              {/* Sculpted bronze statue with subtle verdigris rim highlight */}
              <path d="M -42 -268 L -36 -414 L 36 -414 L 48 -268 Z" fill="#2f463d" />
              <path d="M -36 -400 L -62 -324 L -42 -314 L -22 -372 Z" fill="#253931" />
              <path d="M 36 -400 L 68 -354 L 56 -340 L 26 -376 Z" fill="#253931" />
              <path d="M -30 -408 L -24 -276" fill="none" stroke="#5b8473" strokeWidth={5} opacity={0.5} />
              <circle cx={0} cy={-440} r={26} fill="#2f463d" />
              <rect x={-36} y={-462} width={72} height={11} rx={3} fill="#20312a" />
              <rect x={-22} y={-492} width={44} height={32} rx={3} fill="#20312a" />
            </g>
            {/* Subtle drifting Northern European breeze leaves/motes */}
            {Array.from({ length: 12 }).map((_, i) => (
              <ellipse
                key={i}
                cx={(i * 193 + t * 52) % W}
                cy={240 + ((i * 127 + t * 34) % (groundY - 120))}
                rx={7}
                ry={3.5}
                transform={`rotate(${t * 50 + i * 35} ${(i * 193 + t * 52) % W} ${240 + ((i * 127 + t * 34) % (groundY - 120))})`}
                fill="#b86b35"
                opacity={0.55}
              />
            ))}
          </g>
        )}

        {/* === 17TH-CENTURY VOC / BREDA CHAMBER (PRO 2.5D DEPTH + SWAYING CHANDELIER + DUST MOTES) === */}
        {isTreatyHall && (
          <g>
            <rect x={0} y={0} width={W} height={groundY} fill="#462e1b" />
            {/* Dark oak vaulted ceiling beam */}
            <rect x={0} y={0} width={W} height={130} fill="#2c1b0e" />
            <line x1={0} y1={130} x2={W} y2={130} stroke="#c89a32" strokeWidth={6} opacity={0.7} />
            {/* Tall Dutch leaded arched windows */}
            {[210, 540, 870].map((wx, i) => (
              <g key={i} transform={`translate(${wx + far * 0.4} 0)`}>
                <path d={`M -92 ${groundY - 135} L -92 225 Q 0 115 92 225 L 92 ${groundY - 135} Z`} fill="#ead9a6" stroke="#28170c" strokeWidth={8} />
                <line x1={0} y1={145} x2={0} y2={groundY - 135} stroke="#28170c" strokeWidth={5} />
                <line x1={-92} y1={345} x2={92} y2={345} stroke="#28170c" strokeWidth={5} />
                <line x1={-92} y1={525} x2={92} y2={525} stroke="#28170c" strokeWidth={5} />
              </g>
            ))}
            {/* Oak wainscotting */}
            <rect x={0} y={groundY - 145} width={W} height={145} fill="#382212" stroke="#211208" strokeWidth={6} />
            {/* Framed antique Maluku chart */}
            <g transform={`translate(${W / 2 + mid * 0.2} 360)`}>
              <rect x={-195} y={-120} width={390} height={240} rx={6} fill="#dac596" stroke="#c89a32" strokeWidth={11} />
              <path d="M -145 10 Q 0 -75 145 10" fill="none" stroke="#8a3228" strokeWidth={5} strokeDasharray="10 8" />
              <circle cx={-125} cy={-62} r={22} fill="none" stroke="#6c5230" strokeWidth={3} />
            </g>
            {/* Swaying ornate 17th-century brass Dutch chandelier */}
            <g transform={`translate(${W / 2} 130) rotate(${Math.sin(t * 1.1) * 1.8})`}>
              <line x1={0} y1={0} x2={0} y2={92} stroke="#b88c2c" strokeWidth={6} />
              <path d="M -95 92 Q 0 118 95 92" fill="none" stroke="#d8a838" strokeWidth={6} />
              {[-95, 0, 95].map((cx) => (
                <g key={cx} transform={`translate(${cx} 92)`}>
                  <circle cx={0} cy={-16} r={28} fill="#ffdf7a" opacity={0.22} />
                  <rect x={-5} y={-16} width={10} height={18} fill="#fff6d6" />
                  <path d="M 0 -28 Q 6 -20 0 -14 Q -6 -20 0 -28 Z" fill="#ffbe3b" />
                </g>
              ))}
            </g>
            {/* Warm volumetric sunbeams + golden dust motes */}
            <polygon points={`130,220 310,220 490,${groundY} 220,${groundY}`} fill="url(#sunbeam)" />
            <polygon points={`760,220 940,220 1060,${groundY} 800,${groundY}`} fill="url(#sunbeam)" />
            {Array.from({ length: 14 }).map((_, i) => (
              <circle
                key={i}
                cx={((i * 197 + t * 18) % W)}
                cy={240 + ((i * 113 + Math.sin(t * 1.2 + i) * 24) % (groundY - 260))}
                r={2.5 + (i % 3)}
                fill="#fff2b5"
                opacity={0.45 + 0.3 * Math.sin(t * 2.5 + i)}
              />
            ))}
          </g>
        )}

        {/* === MING IMPERIAL SEA DECK (OVER 3D NUSANTARA OCEAN & VOLCANIC ISLANDS) === */}
        {env === "ming_sea" && (
          <g>
            {/* Distant Ming Treasure Fleet junks sailing in formation across the 3D horizon */}
            <DistantShip x={165 + far * 1.5} y={groundY - 148} scale={0.95} flip={1} t={t} tint="#c9362e" />
            <DistantShip x={895 - far * 1.2} y={groundY - 165} scale={0.76} flip={-1} t={t} tint="#d8523e" />
            <DistantShip x={340 + far * 0.9} y={groundY - 182} scale={0.58} flip={1} t={t} tint="#e06a4a" />
            {/* Wheeling maritime seabirds */}
            {[0, 1, 2].map((i) => {
              const bx = 210 + i * 280 + t * (26 + i * 7);
              const by = 260 + i * 44 + Math.sin(t * 3.1 + i) * 14;
              const wing = Math.sin(t * 6.8 + i * 1.9) * 8;
              return (
                <path
                  key={i}
                  d={`M ${bx - 16} ${by + wing} Q ${bx - 6} ${by - 8} ${bx} ${by} Q ${bx + 6} ${by - 8} ${bx + 16} ${by + wing}`}
                  fill="none"
                  stroke="#182e3d"
                  strokeWidth={3.2}
                  strokeLinecap="round"
                  opacity={0.62}
                />
              );
            })}
            {/* Ornate carved crimson-and-gold Ming flagship deck rail */}
            <rect x={0} y={groundY - 54} width={W} height={16} fill="#8c1c20" stroke="#2a0b0c" strokeWidth={3.5} />
            <line x1={0} y1={groundY - 46} x2={W} y2={groundY - 46} stroke="#E8B838" strokeWidth={4} />
            {Array.from({ length: 12 }).map((_, i) => (
              <rect key={i} x={i * 96 + 22 + mid * 0.25} y={groundY - 38} width={16} height={40} fill="#6e2e18" stroke="#261108" strokeWidth={2.5} />
            ))}
          </g>
        )}

        {/* === MING IMPERIAL COURT (FORBIDDEN CITY / NANJING PALACE OF EMPEROR YONGLE) === */}
        {isMingCourt && (
          <g>
            <rect x={0} y={0} width={W} height={groundY} fill="#5c1317" />
            {/* Tiered carved Ming imperial ceiling beams */}
            <rect x={0} y={0} width={W} height={155} fill="#3d0b0e" />
            <line x1={0} y1={155} x2={W} y2={155} stroke="#E8B838" strokeWidth={10} />
            <line x1={0} y1={170} x2={W} y2={170} stroke="#1f0506" strokeWidth={6} />
            {/* Imperial golden dragon screen medallion behind throne */}
            <g transform={`translate(${W * 0.5 + far * 0.25} ${H * 0.42})`}>
              <circle r={245} fill="#82191e" stroke="#E8B838" strokeWidth={12} />
              <circle r={206} fill="none" stroke="#F4CA4C" strokeWidth={4.5} strokeDasharray="18 10" />
              <circle r={130} fill="#9c2228" opacity={0.65} />
              <text y={34} textAnchor="middle" fontFamily="serif" fontWeight={900} fontSize={120} fill="#E8B838" opacity={0.42}>
                明
              </text>
            </g>
            {/* Towering crimson lacquered dragon pillars */}
            {[112, W - 112].map((px, i) => (
              <g key={i} transform={`translate(${px + mid * 0.2} 0)`}>
                <rect x={-46} y={155} width={92} height={groundY - 155} fill="#9c1c22" stroke="#290708" strokeWidth={5} />
                <rect x={-28} y={155} width={18} height={groundY - 155} fill="#cc353b" opacity={0.5} />
                <rect x={-54} y={180} width={108} height={26} fill="#E8B838" stroke="#290708" strokeWidth={4} />
                <rect x={-54} y={groundY - 52} width={108} height={52} fill="#c9a563" stroke="#290708" strokeWidth={4} />
              </g>
            ))}
            {/* Gently swaying crimson-and-gold Ming silk palace lanterns */}
            {[285, W - 285].map((lx, i) => {
              const swing = Math.sin(t * 1.45 + i * 2.0) * 3.2;
              return (
                <g key={i} transform={`translate(${lx} 160) rotate(${swing})`}>
                  <line x1={0} y1={0} x2={0} y2={95} stroke="#E8B838" strokeWidth={4.5} />
                  <circle cx={0} cy={138} r={68} fill="#ffcf66" opacity={0.24} />
                  <ellipse cx={0} cy={138} rx={36} ry={46} fill="#c92428" stroke="#E8B838" strokeWidth={4.5} />
                  <rect x={-20} y={88} width={40} height={12} rx={3} fill="#E8B838" stroke={INK} strokeWidth={2.5} />
                  <rect x={-18} y={178} width={36} height={12} rx={3} fill="#E8B838" stroke={INK} strokeWidth={2.5} />
                  <line x1={0} y1={190} x2={0} y2={236} stroke="#E8B838" strokeWidth={5} strokeLinecap="round" />
                </g>
              );
            })}
            {/* Volumetric golden sunlit dust shafts */}
            <polygon points={`180,160 390,160 610,${groundY} 300,${groundY}`} fill="url(#sunbeam)" filter="url(#farBlur)" opacity={0.62} />
            <polygon points={`680,160 890,160 1050,${groundY} 760,${groundY}`} fill="url(#sunbeam)" filter="url(#farBlur)" opacity={0.5} />
            {Array.from({ length: 14 }).map((_, i) => (
              <circle
                key={i}
                cx={(i * 193 + t * 22) % W}
                cy={210 + ((i * 119 + Math.sin(t * 1.5 + i) * 28) % (groundY - 240))}
                r={2.5 + (i % 3)}
                fill="#ffe599"
                opacity={0.55 + 0.3 * Math.sin(t * 2.8 + i)}
              />
            ))}
          </g>
        )}

        {/* === KLENTENG SAM PO KONG, SEMARANG (OVER 3D EMERALD SEMARANG MOUNTAIN!) === */}
        {env === "sampokong_temple" && (
          <g>
            {/* Sweeping curved crimson-and-gold Klenteng Sam Po Kong roof eaves */}
            <path d={`M -30 0 L ${W + 30} 0 L ${W + 30} 215 Q ${W * 0.5} 305 -30 215 Z`} fill="#9e1c20" stroke="#2c080a" strokeWidth={6} />
            <path d={`M -20 192 Q ${W * 0.5} 280 ${W + 20} 192`} fill="none" stroke="#c93632" strokeWidth={8} />
            <path d={`M -20 215 Q ${W * 0.5} 305 ${W + 20} 215`} fill="none" stroke="#E8B838" strokeWidth={9} />
            {/* Upturned golden pagoda corner ornaments */}
            <path d="M 0 215 Q 68 205 110 175 L 0 175 Z" fill="#E8B838" stroke="#2c080a" strokeWidth={4} />
            <path d={`M ${W} 215 Q ${W - 68} 205 ${W - 110} 175 L ${W} 175 Z`} fill="#E8B838" stroke="#2c080a" strokeWidth={4} />
            {/* Red lacquered Klenteng pillars flanking the 3D emerald mountain opening */}
            {[104, W - 104].map((px, i) => (
              <g key={i} transform={`translate(${px + near * 0.15} 0)`}>
                <rect x={-32} y={208} width={64} height={groundY - 208} fill="#a82024" stroke="#2c080a" strokeWidth={4.5} />
                <rect x={-20} y={208} width={14} height={groundY - 208} fill="#d4423e" opacity={0.5} />
                <rect x={-40} y={232} width={80} height={22} rx={4} fill="#E8B838" stroke="#2c080a" strokeWidth={3} />
                <rect x={-42} y={groundY - 46} width={84} height={46} rx={4} fill="#8a8274" stroke="#2c080a" strokeWidth={3.5} />
              </g>
            ))}
            {/* Swaying glowing red Sam Po Kong lanterns */}
            {[295, W - 295].map((lx, i) => {
              const swing = Math.sin(t * 1.65 + i * 1.8) * 3.8;
              return (
                <g key={i} transform={`translate(${lx} 245) rotate(${swing})`}>
                  <line x1={0} y1={0} x2={0} y2={62} stroke="#E8B838" strokeWidth={4} />
                  <circle cx={0} cy={98} r={54} fill="#ffd56b" opacity={0.26} />
                  <ellipse cx={0} cy={98} rx={30} ry={38} fill="#c92428" stroke="#E8B838" strokeWidth={4} />
                  <line x1={0} y1={136} x2={0} y2={172} stroke="#E8B838" strokeWidth={4.5} />
                </g>
              );
            })}
            {/* Ornate stone courtyard balustrade */}
            <rect x={0} y={groundY - 42} width={W} height={14} fill="#b8ae9c" stroke="#36322b" strokeWidth={3.5} />
            {Array.from({ length: 12 }).map((_, i) => (
              <rect key={i} x={i * 94 + 18 + mid * 0.2} y={groundY - 30} width={16} height={32} fill="#9c9383" stroke="#36322b" strokeWidth={2.5} />
            ))}
            {/* Glowing bronze incense burner (hiolo) with softly rising fragrant smoke */}
            <g transform={`translate(${W * 0.5} ${groundY + 12})`}>
              {[0, 1, 2].map((k) => {
                const ph = ((k / 3) + t * 0.32) % 1;
                return (
                  <ellipse
                    key={k}
                    cx={Math.sin(ph * 5 + k) * 16}
                    cy={-95 - ph * 110}
                    rx={14 + ph * 22}
                    ry={10 + ph * 14}
                    fill="#f8f2e4"
                    opacity={(1 - ph) * 0.42}
                    filter="url(#soft)"
                  />
                );
              })}
              <path d="M -44 -20 L -36 -74 L 36 -74 L 44 -20 Z" fill="#b88628" stroke={INK} strokeWidth={4} />
              <ellipse cx={0} cy={-74} rx={40} ry={12} fill="#e0b248" stroke={INK} strokeWidth={3.5} />
              <rect x={-52} y={-20} width={104} height={20} rx={4} fill="#8a621c" stroke={INK} strokeWidth={3.5} />
            </g>
          </g>
        )}

        {/* === ABANDONED MING SHIPYARD DUSK (OVER 3D TWILIGHT RIVER, DECAYING 3D HULL RIBS & PIER) === */}
        {env === "ming_shipyard" && (
          <g>
            {/* Rising glowing ash embers from burned maritime records */}
            {Array.from({ length: 22 }).map((_, i) => (
              <circle
                key={i}
                cx={(i * 157 + t * 54) % W}
                cy={groundY + 30 - ((t * 68 + i * 73) % (H * 0.56))}
                r={2.5 + (i % 3.5)}
                fill="#ff9e38"
                opacity={0.78}
              />
            ))}
          </g>
        )}

        {/* === AMSTERDAM & BATAVIA 3D CANAL QUAYS + SWAMP MIST === */}
        {(env === "amsterdam_canal" || env === "batavia_canal" || env === "batavia_plague") && (
          <g>
            {/* Canal embankment stone balustrade framing the 3D receding canal */}
            <rect x={0} y={groundY - 26} width={W} height={28} fill={env === "batavia_plague" ? "#2e362c" : "#6c675d"} stroke="#1d1b18" strokeWidth={3.5} />
            {env === "amsterdam_canal" &&
              [120, 340, 740, 960].map((bx) => (
                <rect key={bx} x={bx - 10 + mid * 0.2} y={groundY - 58} width={20} height={36} rx={4} fill="#36393d" stroke={INK} strokeWidth={3} />
              ))}
            {/* Tropical overhanging canal foliage + buzzing swamp miasma for Batavia */}
            {(env === "batavia_canal" || env === "batavia_plague") && (
              <g>
                <CoastalPalm x={-26 + near * 0.4} y={groundY + 32} flip={1} scale={1.1} t={t} seed={11} dark={env === "batavia_plague"} />
                <CoastalPalm x={W + 26 + near * 0.4} y={groundY + 32} flip={-1} scale={1.1} t={t} seed={12} dark={env === "batavia_plague"} />
                {[0, 1, 2].map((i) => (
                  <ellipse
                    key={i}
                    cx={((i * 440 + t * (22 + i * 7)) % (W + 460)) - 230}
                    cy={groundY - 58 - i * 48}
                    rx={290}
                    ry={42}
                    fill={env === "batavia_plague" ? "#7ea862" : "#b5c27e"}
                    opacity={env === "batavia_plague" ? 0.28 : 0.20}
                    filter="url(#farBlur)"
                  />
                ))}
              </g>
            )}
          </g>
        )}

        {/* === BURNING 1619 JAYAKARTA FOREGROUND EMBERS === */}
        {env === "jayakarta_fire" && (
          <g>
            {Array.from({ length: 28 }).map((_, i) => (
              <circle
                key={i}
                cx={(i * 149 + t * (62 + (i % 4) * 14)) % W}
                cy={groundY + 40 - ((t * (88 + (i % 5) * 18) + i * 71) % (H * 0.62))}
                r={2.5 + (i % 4)}
                fill={i % 2 ? "#ffae34" : "#ff6224"}
                opacity={0.85}
              />
            ))}
          </g>
        )}

        {/* === MODERN FLOODED JAKARTA MONSOON RAIN SHEETS OVER 3D SKYLINE & MONAS === */}
        {env === "jakarta_flood" && (
          <g>
            {/* Concrete flooded street curb */}
            <rect x={0} y={groundY - 18} width={W} height={22} fill="#394452" stroke="#161c24" strokeWidth={3.5} />
            {/* Dual-depth pouring tropical Jakarta monsoon rain */}
            {Array.from({ length: 34 }).map((_, i) => {
              const rx = (i * 107 + t * 70) % (W + 80) - 40;
              const ry = (i * 173 + t * 440) % (groundY + 120);
              return <line key={`jfar_${i}`} x1={rx} y1={ry} x2={rx - 14} y2={ry + 44} stroke="#9eb8d4" strokeOpacity={0.22} strokeWidth={2} />;
            })}
            {Array.from({ length: 22 }).map((_, i) => {
              const rx = (i * 157 + t * 125) % (W + 100) - 50;
              const ry = (i * 211 + t * 620) % H;
              return <line key={`jnear_${i}`} x1={rx} y1={ry} x2={rx - 22} y2={ry + 72} stroke="#cce2f7" strokeOpacity={0.34} strokeWidth={2.8} />;
            })}
          </g>
        )}

        {/* === JAVANESE PENDOPO / SINGASARI PALACE === */}
        {isJavaneseHall && (
          <g>
            <rect x={0} y={H * 0.18} width={W} height={groundY - H * 0.18} fill="#79a86b" opacity={0.32} />
            <path d={`M -40 ${groundY} L ${W * 0.28 + far} ${H * 0.34} L ${W * 0.62 + far} ${groundY} Z`} fill="#49684c" opacity={0.35} filter="url(#farBlur)" />
            <rect x={0} y={0} width={W} height={H * 0.19} fill="#462512" />
            <path d={`M 0 ${H * 0.19} L ${W} ${H * 0.19}`} stroke="#D8A63A" strokeWidth={10} />
            {[140, 440, 740, 1020].map((px, i) => (
              <g key={i} transform={`translate(${px + far * 0.6} 0)`}>
                <rect x={-34} y={H * 0.19} width={68} height={groundY - H * 0.19} fill="#5C3218" stroke="#2A150A" strokeWidth={4} />
                <rect x={-42} y={H * 0.21} width={84} height={24} rx={5} fill="#D8A63A" stroke="#2A150A" strokeWidth={3} />
              </g>
            ))}
            <polygon points={`180,${H * 0.19} 360,${H * 0.19} 580,${groundY} 320,${groundY}`} fill="url(#sunbeam)" />
          </g>
        )}

        {/* === YUAN IMPERIAL HALL === */}
        {isYuanHall && (
          <g>
            <rect x={0} y={0} width={W} height={groundY} fill="#5C1317" />
            <circle cx={W * 0.5} cy={H * 0.45} r={250} fill="#8C1D22" stroke="#E8B838" strokeWidth={12} />
            {[120, W - 120].map((px, i) => (
              <rect key={i} x={px - 48} y={0} width={96} height={groundY} fill="#9C1C22" stroke="#2C080A" strokeWidth={5} />
            ))}
          </g>
        )}

        {/* === FOREST (OVER 3D TROPICAL VOLCANO) === */}
        {env === "forest" && (
          <g>
            <polygon points={`140,0 320,0 560,${groundY} 280,${groundY}`} fill="url(#sunbeam)" />
            <NutmegTree x={110 + mid * 0.6} y={groundY + 16} scale={1.08} t={t} seed={9} />
            <NutmegTree x={970 + mid * 0.6} y={groundY + 14} scale={1.05} t={t} seed={10} />
          </g>
        )}

        {/* === COLONIAL / MODERN MANHATTAN === */}
        {env === "manhattan_colonial" && (
          <g>
            <rect x={0} y={H * 0.50} width={W} height={groundY - H * 0.50} fill="#467a99" />
            {[140, 310, 480, 780, 940].map((hx, i) => (
              <g key={i} transform={`translate(${hx + far * 0.8} ${groundY})`} stroke="#2b1c10" strokeWidth={4}>
                <rect x={-56} y={-190 - (i % 2) * 35} width={112} height={190 + (i % 2) * 35} fill={i % 2 ? "#b85c38" : "#d8c39a"} />
                <polygon points={`-62,${-190 - (i % 2) * 35} 0,${-260 - (i % 2) * 35} 62,${-190 - (i % 2) * 35}`} fill="#7a321c" />
              </g>
            ))}
          </g>
        )}

        {env === "manhattan_modern" && (
          <g>
            <rect x={0} y={H * 0.42} width={W} height={groundY - H * 0.42} fill="#e88a4c" opacity={0.35} />
            {[
              [70, 320, 95], [175, 440, 105], [290, 560, 110], [420, 480, 95],
              [530, 660, 115], [660, 510, 100], [775, 420, 105], [895, 350, 110],
            ].map(([bx, bh, bw], i) => (
              <rect key={i} x={bx + far * 0.5} y={groundY - bh} width={bw} height={bh} fill={i % 2 ? "#1e2f4d" : "#263c60"} stroke="#0e1726" strokeWidth={4} />
            ))}
          </g>
        )}

        {/* === GROUND PLANE WITH ORGANIC SHORELINE / ARCHITECTURE PERSPECTIVE === */}
        <path d={`M 0 ${groundY} Q ${W / 2} ${groundY - 22} ${W} ${groundY} L ${W} ${H} L 0 ${H} Z`} fill="url(#grd)" />
        <path d={`M 0 ${groundY} Q ${W / 2} ${groundY - 22} ${W} ${groundY}`} fill="none" stroke="#000" strokeOpacity={0.30} strokeWidth={5} />

        {/* Perspective wooden deck / cobblestone / urban plaza / temple courtyard floor lines */}
        {(env === "banda_council" || env === "ming_sea" || env === "sampokong_temple" || env === "amsterdam_canal" || env === "batavia_canal" || env === "batavia_plague" || env === "weltevreden_hill" || env === "jakarta_flood" || isMingCourt || isTreatyHall || isHoorn || isJavaneseHall || isYuanHall) && (
          <g>
            {[-3, -2, -1, 0, 1, 2, 3].map((k) => (
              <line
                key={k}
                x1={W / 2 + k * 125 + near * 0.15}
                y1={groundY}
                x2={W / 2 + k * 330 + fg * 0.15}
                y2={H}
                stroke="#000"
                strokeOpacity={isHoorn ? 0.16 : 0.18}
                strokeWidth={3}
              />
            ))}
            {[0.18, 0.38, 0.62, 0.86].map((u) => (
              <line
                key={u}
                x1={0}
                y1={groundY + (H - groundY) * u}
                x2={W}
                y2={groundY + (H - groundY) * u}
                stroke="#000"
                strokeOpacity={0.14}
                strokeWidth={3}
              />
            ))}
          </g>
        )}

        {/* Coastal volcanic rocks & tropical grass micro-details on Banda exteriors */}
        {(env === "banda_island" || env === "banda_mountain" || env === "dark_banda" || env === "forest") && (
          <g transform={`translate(${near * 0.4} 0)`}>
            {[110, 260, 790, 955].map((rx, i) => (
              <g key={i} transform={`translate(${rx} ${groundY + 18 + (i % 2) * 16})`}>
                <ellipse cx={0} cy={0} rx={36 + (i % 2) * 14} ry={14} fill={env === "dark_banda" ? "#1e2422" : "#565a4e"} stroke={INK} strokeWidth={3} />
                <ellipse cx={-8} cy={-4} rx={16} ry={5} fill="#fff" opacity={0.12} />
              </g>
            ))}
          </g>
        )}

        {/* === LAYER 5: FOREGROUND DEPTH-OF-FIELD BOKEH FOLIAGE (2.2x FAST PARALLAX!) === */}
        {(env === "banda_island" || env === "banda_mountain" || env === "dark_banda" || env === "forest") && (
          <g transform={`translate(${fg * 0.35} 0)`} filter="url(#fgBokeh)" opacity={0.78}>
            <ellipse cx={24} cy={H - 18} rx={170} ry={95} fill={env === "dark_banda" || env === "banda_mountain" ? "#0d1612" : "#1a3b18"} />
            <ellipse cx={W - 24} cy={H - 16} rx={175} ry={98} fill={env === "dark_banda" || env === "banda_mountain" ? "#0d1612" : "#1a3b18"} />
            <ellipse cx={155} cy={H + 14} rx={125} ry={70} fill={env === "dark_banda" || env === "banda_mountain" ? "#13211a" : "#254f20"} />
            <ellipse cx={W - 160} cy={H + 14} rx={130} ry={72} fill={env === "dark_banda" || env === "banda_mountain" ? "#13211a" : "#254f20"} />
          </g>
        )}

        {/* Filmic atmospheric vignette + fine vintage documentary frame */}
        <rect width={W} height={H} fill="url(#sceneVignette)" pointerEvents="none" />
        <rect x={18} y={18} width={W - 36} height={H - 36} fill="none" stroke="#EFE2BE" strokeOpacity={0.24} strokeWidth={2.5} rx={6} />
      </svg>
    </div>
  );
};
