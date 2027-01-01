"use client";

import type { Lang } from "@/lib/types";

const HERO_STORY_COPY: Record<
  Lang,
  {
    ariaLabel: string;
    p1Tag: string;
    p1Title: string;
    p1Sub: string;
    p2Tag: string;
    p2Title: string;
    p2Sub: string;
    p3Tag: string;
    p3Title: string;
    p3Sub: string;
  }
> = {
  en: {
    ariaLabel:
      "Three connected architectural story panels showing 01 Research with colorful lab chemicals in test tubes, 02 Unbranded bulk solution bottles, and 03 Satisfied farmer shaking hands with advisor",
    p1Tag: "01 · Research",
    p1Title: "Lab-tested blends",
    p1Sub: "Bio, PGR & crop care",
    p2Tag: "02 · Solution",
    p2Title: "Unbranded bulk",
    p2Sub: "Case MOQ supply",
    p3Tag: "03 · Satisfied",
    p3Title: "Trusted in MP fields",
    p3Sub: "Repeat dealer orders",
  },
  hi: {
    ariaLabel:
      "तीन जुड़े हुए चरण: 01 शोध में रंगीन लैब रसायनों की परखनलियाँ, 02 बिना ब्रांड के थोक समाधान की बोतलें, और 03 संतुष्ट किसान व सलाहकार का हाथ मिलाना",
    p1Tag: "01 · शोध",
    p1Title: "लैब-परीक्षित मिश्रण",
    p1Sub: "बायो, PGR व फसल देखभाल",
    p2Tag: "02 · समाधान",
    p2Title: "बिना ब्रांड थोक",
    p2Sub: "केस MOQ सप्लाई",
    p3Tag: "03 · संतुष्ट",
    p3Title: "एमपी खेतों में भरोसा",
    p3Sub: "नियमित थोक ऑर्डर",
  },
};

export function HeroSceneSvg({ lang = "en" }: { lang?: Lang }) {
  const copy = HERO_STORY_COPY[lang] ?? HERO_STORY_COPY.en;

  return (
    <svg
      id="hero-editorial-svg"
      className="hero-editorial-svg"
      viewBox="0 0 640 400"
      preserveAspectRatio="xMidYMid slice"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={copy.ariaLabel}
    >
      <defs>
        <linearGradient id="cb-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#112418" />
          <stop offset="100%" stopColor="#16301F" />
        </linearGradient>
        <linearGradient id="cb-card" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1B3926" />
          <stop offset="100%" stopColor="#13291B" />
        </linearGradient>
        <linearGradient id="cb-hdpe" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#FCFBF8" />
          <stop offset="72%" stopColor="#EFEADF" />
          <stop offset="100%" stopColor="#DBD2C2" />
        </linearGradient>
        <linearGradient id="cb-glass" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#E7F2E9" stopOpacity="0.34" />
          <stop offset="40%" stopColor="#FFFFFF" stopOpacity="0.06" />
          <stop offset="100%" stopColor="#E7F2E9" stopOpacity="0.24" />
        </linearGradient>
        <linearGradient id="cb-chem-blue" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#1E6098" />
          <stop offset="100%" stopColor="#3D9EE6" />
        </linearGradient>
        <linearGradient id="cb-chem-amber" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#B97918" />
          <stop offset="100%" stopColor="#EEB83E" />
        </linearGradient>
        <linearGradient id="cb-chem-ruby" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#9E2E44" />
          <stop offset="100%" stopColor="#E2576E" />
        </linearGradient>
        <linearGradient id="cb-chem-emerald" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#17754C" />
          <stop offset="100%" stopColor="#32BE7A" />
        </linearGradient>
        <linearGradient id="cb-chem-violet" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#6B46B8" />
          <stop offset="100%" stopColor="#A57DF2" />
        </linearGradient>
        <clipPath id="cb-clip-3">
          <rect x="432" y="24" width="184" height="318" rx="12" />
        </clipPath>
      </defs>

      {/* Background Horizon Contour Uniting Panels */}
      <rect x="0" y="0" width="640" height="400" fill="url(#cb-bg)" />
      <path d="M0 250 Q160 222 320 242 T640 226" fill="none" stroke="#2F523B" strokeOpacity="0.5" strokeWidth="1" />
      <path d="M0 282 Q160 264 320 278 T640 266" fill="none" stroke="#D8A84E" strokeOpacity="0.16" strokeWidth="1" />

      {/* ===== PANEL 1: 01 RESEARCH ===== */}
      <g className="cb-panel-1">
        <rect x="24" y="24" width="184" height="318" rx="12" fill="url(#cb-card)" stroke="#2F523B" strokeWidth="1.2" />
        <rect className="cb-bar-1" x="24" y="24" width="184" height="4" rx="2" fill="#D8A84E" />
        <text x="40" y="54" fill="#D8A84E" fontSize="12" fontWeight="600">
          {copy.p1Tag}
        </text>
        <line x1="40" y1="66" x2="192" y2="66" stroke="#2F523B" strokeWidth="1" />

        {/* Soft monoline microscope silhouette behind */}
        <g transform="translate(42, 118)" fill="none" stroke="#355F43" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" opacity="0.65">
          <path d="M18 14 L28 4 L40 16 L30 26 Z" />
          <path d="M26 24 L14 48" />
          <path d="M14 44 C32 42 40 62 24 78" />
          <line x1="4" y1="64" x2="28" y2="64" />
          <line x1="2" y1="86" x2="36" y2="86" />
        </g>

        {/* Lab Shelf */}
        <rect x="40" y="256" width="152" height="8" rx="2" fill="#234831" stroke="#3B684A" strokeWidth="1" />

        {/* 3 Borosilicate Test Tubes in Brass Rack (Cobalt Blue, Marigold Amber, Ruby Crimson) */}
        <g transform="translate(48, 0)">
          <rect x="0" y="248" width="76" height="8" rx="2" fill="#8C6A2E" />
          <rect x="3" y="182" width="4" height="68" fill="#A07A34" />
          <rect x="69" y="182" width="4" height="68" fill="#A07A34" />

          {/* Tube 1: Cobalt Blue */}
          <g transform="translate(18, 0)">
            <path d="M-7 152 L-7 236 A7 7 0 0 0 7 236 L7 152 Z" fill="url(#cb-glass)" stroke="#C9D8CC" strokeOpacity="0.78" strokeWidth="1.1" />
            <path d="M-5.6 192 L-5.6 236 A5.6 5.6 0 0 0 5.6 236 L5.6 192 Z" fill="url(#cb-chem-blue)" />
            <ellipse cx="0" cy="192" rx="5.6" ry="1.9" fill="#7ED3FF" />
            <line x1="-3.7" y1="158" x2="-3.7" y2="232" stroke="#FFFFFF" strokeOpacity="0.42" strokeWidth="1.2" strokeLinecap="round" />
            <path d="M2.4 202 H5 M2.4 212 H5 M2.4 222 H5" stroke="#E7F2E9" strokeOpacity="0.6" strokeWidth="0.8" />
            <ellipse cx="0" cy="152" rx="8" ry="2" fill="none" stroke="#E7F2E9" strokeOpacity="0.86" strokeWidth="1.2" />
            <circle className="cb-bub-a" cx="-1" cy="232" r="1.6" fill="#CBEBFF" />
            <circle className="cb-bub-c" cx="2.1" cy="224" r="1.1" fill="#CBEBFF" />
          </g>

          {/* Tube 2: Marigold Amber */}
          <g transform="translate(38, 0)">
            <path d="M-7 142 L-7 236 A7 7 0 0 0 7 236 L7 142 Z" fill="url(#cb-glass)" stroke="#C9D8CC" strokeOpacity="0.78" strokeWidth="1.1" />
            <path d="M-5.6 178 L-5.6 236 A5.6 5.6 0 0 0 5.6 236 L5.6 178 Z" fill="url(#cb-chem-amber)" />
            <ellipse cx="0" cy="178" rx="5.6" ry="1.9" fill="#FCE28B" />
            <line x1="-3.7" y1="148" x2="-3.7" y2="232" stroke="#FFFFFF" strokeOpacity="0.42" strokeWidth="1.2" strokeLinecap="round" />
            <path d="M2.4 188 H5 M2.4 200 H5 M2.4 212 H5 M2.4 224 H5" stroke="#FFF4D8" strokeOpacity="0.6" strokeWidth="0.8" />
            <ellipse cx="0" cy="142" rx="8" ry="2" fill="none" stroke="#E7F2E9" strokeOpacity="0.86" strokeWidth="1.2" />
            <circle className="cb-bub-b" cx="1.2" cy="228" r="1.7" fill="#FFF5D1" />
            <circle className="cb-bub-a" cx="-2" cy="218" r="1.1" fill="#FFF5D1" />
          </g>

          {/* Tube 3: Ruby Crimson */}
          <g transform="translate(58, 0)">
            <path d="M-7 156 L-7 236 A7 7 0 0 0 7 236 L7 156 Z" fill="url(#cb-glass)" stroke="#C9D8CC" strokeOpacity="0.78" strokeWidth="1.1" />
            <path d="M-5.6 198 L-5.6 236 A5.6 5.6 0 0 0 5.6 236 L5.6 198 Z" fill="url(#cb-chem-ruby)" />
            <ellipse cx="0" cy="198" rx="5.6" ry="1.9" fill="#FA9CA9" />
            <line x1="-3.7" y1="162" x2="-3.7" y2="232" stroke="#FFFFFF" strokeOpacity="0.42" strokeWidth="1.2" strokeLinecap="round" />
            <path d="M2.4 208 H5 M2.4 220 H5" stroke="#FFE3E7" strokeOpacity="0.6" strokeWidth="0.8" />
            <ellipse cx="0" cy="156" rx="8" ry="2" fill="none" stroke="#E7F2E9" strokeOpacity="0.86" strokeWidth="1.2" />
            <circle className="cb-bub-c" cx="-1" cy="230" r="1.5" fill="#FFD8DE" />
            <circle className="cb-bub-b" cx="2" cy="222" r="1.1" fill="#FFD8DE" />
          </g>

          {/* Front Brass Rack Bars */}
          <rect x="0" y="184" width="76" height="5" rx="1.5" fill="#C49A48" stroke="#EBC46D" strokeOpacity="0.45" strokeWidth="0.7" />
          <rect x="0" y="218" width="76" height="4" rx="1.5" fill="#9E7630" stroke="#D8A84E" strokeOpacity="0.35" strokeWidth="0.6" />
        </g>

        {/* Conical Flask (Bio-Emerald) + Pipette (Amethyst-Violet Reagent) */}
        <g transform="translate(158, 0)">
          <path d="M-7 194 L-7 212 L-22 250 A6 6 0 0 0 -17 256 L17 256 A6 6 0 0 0 22 250 L7 212 L7 194 Z" fill="url(#cb-glass)" stroke="#D4E2D7" strokeOpacity="0.82" strokeWidth="1.2" />
          <path d="M-15 232 L-20.5 248 A5 5 0 0 0 -16 254.5 L16 254.5 A5 5 0 0 0 20.5 248 L15 232 Z" fill="url(#cb-chem-emerald)" />
          <ellipse cx="0" cy="232" rx="14.6" ry="2.7" fill="#7CEAB0" />
          <circle className="cb-bub-a" cx="-5.5" cy="249" r="1.3" fill="#B8F7D4" />
          <circle className="cb-bub-b" cx="6.2" cy="246" r="1.1" fill="#B8F7D4" />
          <path d="M-4 200 L-4 212 L-15.5 244" fill="none" stroke="#FFFFFF" strokeOpacity="0.38" strokeWidth="1.4" strokeLinecap="round" />
          <g transform="translate(0, 232)">
            <ellipse className="anim-origin cb-ripple" cx="0" cy="0" rx="11" ry="2.6" fill="none" stroke="#D1B3FF" strokeWidth="1.5" />
            <ellipse className="anim-origin cb-ripple" cx="0" cy="0" rx="6.5" ry="1.6" fill="none" stroke="#FCE28B" strokeWidth="1.1" />
          </g>
          <ellipse cx="0" cy="194" rx="9" ry="2" fill="none" stroke="#E7F2E9" strokeOpacity="0.92" strokeWidth="1.2" />
          {/* Pipette with Amethyst-Violet Reagent */}
          <path d="M-5.5 144 C-5.5 135 -4 132 0 132 C4 132 5.5 135 5.5 144 Z" fill="#276236" stroke="#7AD66E" strokeOpacity="0.6" strokeWidth="0.9" />
          <rect x="-6.5" y="143" width="13" height="4" rx="1.5" fill="#D8A84E" />
          <path d="M-3 147 L-3 172 L-1.2 180 L1.2 180 L3 172 L3 147 Z" fill="#E7F2E9" fillOpacity="0.28" stroke="#E7F2E9" strokeOpacity="0.78" strokeWidth="0.9" />
          <path d="M-1.9 156 L-1.9 172 L-0.8 179 L0.8 179 L1.9 172 L1.9 156 Z" fill="url(#cb-chem-violet)" />
          <g className="cb-drop">
            <path d="M0 180 C2.6 184 3.3 186 3.3 187.8 A3.3 3.3 0 1 1 -3.3 187.8 C-3.3 186 -2.6 184 0 180 Z" fill="#B994FA" />
            <circle cx="-0.9" cy="186.6" r="0.9" fill="#EDE2FF" />
          </g>
        </g>

        <text x="116" y="294" textAnchor="middle" fill="#FCFBF8" fontSize="13" fontWeight="600">
          {copy.p1Title}
        </text>
        <text x="116" y="314" textAnchor="middle" fill="#C9CFC6" fontSize="12">
          {copy.p1Sub}
        </text>
      </g>

      {/* Arrow Connector 1 -> 2 */}
      <g transform="translate(218, 183)">
        <g className="cb-arrow-1">
          <path d="M-5 -7 L3 0 L-5 7" fill="none" stroke="#D8A84E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </g>

      {/* ===== PANEL 2: 02 SOLUTION ===== */}
      <g className="cb-panel-2">
        <rect x="228" y="24" width="184" height="318" rx="12" fill="url(#cb-card)" stroke="#2F523B" strokeWidth="1.2" />
        <rect className="cb-bar-2" x="228" y="24" width="184" height="4" rx="2" fill="#D8A84E" />
        <text x="244" y="54" fill="#D8A84E" fontSize="12" fontWeight="600">
          {copy.p2Tag}
        </text>
        <line x1="244" y1="66" x2="396" y2="66" stroke="#2F523B" strokeWidth="1" />

        {/* Quality Verification Arc */}
        <path className="cb-q-arc" d="M262 152 Q320 96 378 152" fill="none" stroke="#D8A84E" strokeWidth="1.6" strokeDasharray="4 4" strokeLinecap="round" />
        <circle cx="320" cy="118" r="4" fill="#EBC46D" />

        {/* Sandstone Plinth */}
        <path d="M248 250 L386 250 L392 256 L254 256 Z" fill="#DFD5C4" />
        <rect x="248" y="256" width="144" height="10" rx="2" fill="#B9AD98" />

        {/* Unbranded Bulk Containers (Zero Logos) */}
        <g className="cb-pack-lift">
          {/* 5L White HDPE Jerrycan (Green Cap) */}
          <g transform="translate(260, 160)">
            <path d="M4 22 Q4 9 18 9 L42 9 Q56 9 56 22 L56 84 Q56 90 50 90 L10 90 Q4 90 4 84 Z" fill="url(#cb-hdpe)" stroke="#CFC7B8" strokeWidth="1" />
            <rect x="33" y="16" width="15" height="14" rx="5" fill="#173322" />
            <line x1="10" y1="44" x2="50" y2="44" stroke="#D5CCB9" strokeWidth="1.2" />
            <line x1="10" y1="76" x2="50" y2="76" stroke="#D5CCB9" strokeWidth="1.2" />
            <rect x="11" y="0" width="18" height="9" rx="2" fill="#276236" />
            <line x1="16" y1="0" x2="16" y2="9" stroke="#49A353" strokeWidth="1" />
            <line x1="22" y1="0" x2="22" y2="9" stroke="#49A353" strokeWidth="1" />
          </g>
          {/* 1L White HDPE Bottle (Gold Cap) */}
          <g transform="translate(324, 184)">
            <path d="M9 12 L25 12 L30 25 L30 62 Q30 66 26 66 L8 66 Q4 66 4 62 L4 25 Z" fill="url(#cb-hdpe)" stroke="#CFC7B8" strokeWidth="1" />
            <line x1="6" y1="32" x2="28" y2="32" stroke="#D5CCB9" strokeWidth="1.1" />
            <rect x="9" y="2" width="16" height="10" rx="2" fill="#D8A84E" />
            <line x1="14" y1="2" x2="14" y2="12" stroke="#9E6E1E" strokeWidth="1" />
            <line x1="20" y1="2" x2="20" y2="12" stroke="#9E6E1E" strokeWidth="1" />
          </g>
          {/* Small Glass Assay Beaker */}
          <g transform="translate(362, 224)">
            <rect x="0" y="0" width="22" height="26" rx="2" fill="url(#cb-glass)" stroke="#D4E2D7" strokeOpacity="0.72" strokeWidth="1" />
            <rect x="1.5" y="10" width="19" height="14.5" fill="#C99636" fillOpacity="0.88" />
            <ellipse cx="11" cy="10" rx="9.5" ry="1.8" fill="#EBC46D" />
          </g>
        </g>

        {/* Spotless Healthy Green Soybean Leaf */}
        <g transform="translate(262, 251)">
          <path d="M0 0 C-11 -9 -18 -4 -12 3 C-6 6 -2 3 0 0Z" fill="#276236" />
          <path d="M0 0 C10 -10 18 -5 12 2 C6 5 2 3 0 0Z" fill="#49A353" />
        </g>

        <text x="320" y="294" textAnchor="middle" fill="#FCFBF8" fontSize="13" fontWeight="600">
          {copy.p2Title}
        </text>
        <text x="320" y="314" textAnchor="middle" fill="#C9CFC6" fontSize="12">
          {copy.p2Sub}
        </text>
      </g>

      {/* Arrow Connector 2 -> 3 */}
      <g transform="translate(422, 183)">
        <g className="cb-arrow-2">
          <path d="M-5 -7 L3 0 L-5 7" fill="none" stroke="#D8A84E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </g>

      {/* ===== PANEL 3: 03 SATISFIED ===== */}
      <g className="cb-panel-3">
        <rect x="432" y="24" width="184" height="318" rx="12" fill="url(#cb-card)" stroke="#2F523B" strokeWidth="1.2" />
        <g clipPath="url(#cb-clip-3)">
          {/* Sunlit horizon behind figures */}
          <g transform="translate(524, 152)">
            <g className="anim-origin cb-p3-sun">
              <circle cx="0" cy="0" r="46" fill="#D8A84E" fillOpacity="0.16" />
              <circle cx="0" cy="0" r="26" fill="#EBC46D" fillOpacity="0.88" />
            </g>
          </g>
          <path d="M432 204 Q492 174 556 196 T616 184 L616 266 L432 266Z" fill="#183624" />
          <rect x="432" y="250" width="184" height="92" fill="#12271A" />

          {/* Growing soybean & wheat corners */}
          <g transform="translate(454, 264)">
            <g className="anim-origin cb-p3-crop">
              <path d="M0 0 Q-2 -24 -4 -44" fill="none" stroke="#8C994C" strokeWidth="1.8" />
              <path d="M-4 -44 C-9 -38 -9 -28 -4 -30 C1 -28 1 -38 -4 -44Z" fill="#EBC46D" />
              <path d="M-4 -34 C-9 -28 -9 -18 -4 -20 C1 -18 1 -28 -4 -34Z" fill="#D8A84E" />
            </g>
          </g>
          <g transform="translate(594, 264)">
            <g className="anim-origin cb-p3-crop">
              <path d="M0 0 Q0 -20 0 -38" fill="none" stroke="#3B8E46" strokeWidth="2" />
              <path d="M0 -18 C-11 -19 -14 -26 -7 -28 C-2 -26 0 -22 0 -18Z" fill="#49A353" />
              <path d="M0 -24 C11 -25 14 -32 7 -34 C2 -32 0 -28 0 -24Z" fill="#276236" />
              <path d="M0 -36 C-5 -42 0 -46 0 -46 C0 -46 5 -42 0 -36Z" fill="#49A353" />
            </g>
          </g>

          {/* Verified Satisfaction Gold Checkmark Badge */}
          <g transform="translate(524, 108)">
            <g className="anim-origin cb-sat-ring">
              <circle cx="0" cy="0" r="18" fill="#276236" stroke="#D8A84E" strokeWidth="1.5" />
              <path className="cb-sat-chk" d="M-8 0.5 L-2.5 6 L8 -5.5" fill="none" stroke="#FCFBF8" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
            </g>
          </g>

          {/* Left: Agro Advisor / Dealer */}
          <g transform="translate(494, 260)">
            <path d="M-6 -26 L-8 2 M5 -26 L8 2" stroke="#243B2D" strokeWidth="7" strokeLinecap="round" />
            <path d="M-12 -70 L12 -70 L15 -22 L-14 -22Z" fill="#DCE5D9" />
            <path d="M-4 -70 L0 -62 L4 -70" fill="none" stroke="#276236" strokeWidth="1.4" />
            <path d="M-12 -64 L-19 -44 L-10 -38" fill="none" stroke="#DCE5D9" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="-24" y="-44" width="12" height="16" rx="2" fill="#D8A84E" />
            <rect x="-22" y="-41" width="8" height="10" rx="1" fill="#FCFBF8" />
            <circle cx="0" cy="-84" r="10.5" fill="#B57E57" />
            <path d="M-10.5 -86 Q-10 -97 1 -96 Q11 -96 10.5 -86 Q0 -90 -10.5 -86Z" fill="#231D1A" />
            <path d="M-5 -85 Q-3 -86.8 -1 -85 M2 -85 Q4 -86.8 6 -85" fill="none" stroke="#2E1C11" strokeWidth="1.2" strokeLinecap="round" />
            <path d="M-3 -78.5 Q0.5 -75.8 4 -78.5" fill="none" stroke="#FCFBF8" strokeWidth="1.4" strokeLinecap="round" />
          </g>

          {/* Right: Satisfied Indian Farmer */}
          <g transform="translate(554, 260)">
            <path d="M-6 -26 L-8 2 M5 -26 L8 2" stroke="#E8E2D4" strokeWidth="7" strokeLinecap="round" />
            <path d="M-12 -70 L12 -70 L15 -22 L-14 -22Z" fill="#F6F3EB" />
            <path d="M-11 -70 Q0 -60 11 -66 L9 -55 Q0 -50 -12 -59Z" fill="#276236" />
            <path d="M12 -64 L18 -44 L9 -39" fill="none" stroke="#F6F3EB" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
            <g transform="translate(18, -42) rotate(16)">
              <line x1="0" y1="12" x2="0" y2="-22" stroke="#D8A84E" strokeWidth="1.8" />
              <path d="M0 -24 C-4 -18 -4 -10 0 -12 C4 -10 4 -18 0 -24Z" fill="#EBC46D" />
            </g>
            <circle cx="0" cy="-84" r="10.5" fill="#A46F49" />
            <path d="M-5.5 -85 Q-3.5 -86.8 -1.5 -85 M1.5 -85 Q3.5 -86.8 5.5 -85" fill="none" stroke="#2E1C11" strokeWidth="1.2" strokeLinecap="round" />
            <path d="M-3.5 -78.5 Q0 -75.8 3.5 -78.5" fill="none" stroke="#FCFBF8" strokeWidth="1.4" strokeLinecap="round" />
            <path d="M-12 -88 Q-12 -103 1 -102 Q13 -101 12 -88 Q0 -84 -12 -88Z" fill="#D8A84E" />
            <path d="M-9 -93 Q0 -98 10 -92" fill="none" stroke="#9E6E1E" strokeWidth="1.4" />
          </g>

          {/* Clasped Handshake Center */}
          <g className="cb-handshake">
            <path d="M506 196 L524 214" stroke="#DCE5D9" strokeWidth="5.5" strokeLinecap="round" />
            <path d="M542 196 L524 214" stroke="#F6F3EB" strokeWidth="5.5" strokeLinecap="round" />
            <ellipse cx="524" cy="214" rx="6.5" ry="4.5" fill="#AD7852" stroke="#2E1C11" strokeOpacity="0.3" strokeWidth="0.8" />
          </g>
        </g>

        {/* Top Bar & Label */}
        <rect className="cb-bar-3" x="432" y="24" width="184" height="4" rx="2" fill="#D8A84E" />
        <text x="448" y="54" fill="#D8A84E" fontSize="12" fontWeight="600">
          {copy.p3Tag}
        </text>
        <line x1="448" y1="66" x2="600" y2="66" stroke="#2F523B" strokeWidth="1" />

        <text x="524" y="294" textAnchor="middle" fill="#FCFBF8" fontSize="13" fontWeight="600">
          {copy.p3Title}
        </text>
        <text x="524" y="314" textAnchor="middle" fill="#C9CFC6" fontSize="12">
          {copy.p3Sub}
        </text>
      </g>

      {/* ===== BOTTOM 3-SEGMENT TIMELINE PROGRESS ===== */}
      <g transform="translate(24, 366)">
        <rect x="0" y="0" width="184" height="4" rx="2" fill="#213E2B" />
        <rect className="anim-origin cb-prog-1" x="0" y="0" width="184" height="4" rx="2" fill="#D8A84E" />
      </g>

      <g transform="translate(228, 366)">
        <rect x="0" y="0" width="184" height="4" rx="2" fill="#213E2B" />
        <rect className="anim-origin cb-prog-2" x="0" y="0" width="184" height="4" rx="2" fill="#D8A84E" />
      </g>

      <g transform="translate(432, 366)">
        <rect x="0" y="0" width="184" height="4" rx="2" fill="#213E2B" />
        <rect className="anim-origin cb-prog-3" x="0" y="0" width="184" height="4" rx="2" fill="#D8A84E" />
      </g>
    </svg>
  );
}
