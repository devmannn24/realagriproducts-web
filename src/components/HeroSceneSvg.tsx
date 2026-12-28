"use client";

export function HeroSceneSvg() {
  return (
    <svg id="hero-editorial-svg" className="hero-editorial-svg" viewBox="0 0 640 400" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Editorial sunrise illustration of a farmer tending black soil as soybean and wheat crops rise">
                    <defs>
                      <linearGradient id="rap-ed-a-sky" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#1B1F22"/>
                        <stop offset="56%" stopColor="#282B27"/>
                        <stop offset="100%" stopColor="#3E3524"/>
                      </linearGradient>
                      <linearGradient id="rap-ed-a-dawn" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#3F3421" stopOpacity="0.1"/>
                        <stop offset="65%" stopColor="#8C672A" stopOpacity="0.52"/>
                        <stop offset="100%" stopColor="#D4A24C" stopOpacity="0.58"/>
                      </linearGradient>
                      <radialGradient id="rap-ed-a-halo" cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stopColor="#E5B75B" stopOpacity="0.55"/>
                        <stop offset="60%" stopColor="#D4A24C" stopOpacity="0.18"/>
                        <stop offset="100%" stopColor="#D4A24C" stopOpacity="0"/>
                      </radialGradient>
                      <linearGradient id="rap-ed-a-soil" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#262A2D"/>
                        <stop offset="45%" stopColor="#1E2225"/>
                        <stop offset="100%" stopColor="#131618"/>
                      </linearGradient>
                      <clipPath id="rap-ed-a-clip"><rect x="0" y="0" width="640" height="400"/></clipPath>
                    </defs>

                    <g clipPath="url(#rap-ed-a-clip)">
                      {/* Base & Animated Dawn Sky */}
                      <rect x="0" y="0" width="640" height="270" fill="url(#rap-ed-a-sky)"/>
                      <rect className="ed-sky-warm" x="0" y="0" width="640" height="260" fill="url(#rap-ed-a-dawn)"/>

                      {/* Rising Sun & Engraved Halo */}
                      <g transform="translate(468, 186)">
                        <g className="anim-origin ed-sun-rise">
                          <circle className="anim-origin ed-sun-halo" cx="0" cy="0" r="126" fill="url(#rap-ed-a-halo)"/>
                          <circle cx="0" cy="0" r="88" fill="none" stroke="#D4A24C" strokeOpacity="0.24" strokeWidth="1" strokeDasharray="3 6"/>
                          <circle cx="0" cy="0" r="64" fill="none" stroke="#D4A24C" strokeOpacity="0.34" strokeWidth="1"/>
                          <circle cx="0" cy="0" r="46" fill="#E5B75B"/>
                        </g>
                      </g>

                      {/* Distant Birds */}
                      <g transform="translate(210, 96)">
                        <g className="ed-bird-1">
                          <path d="M-8 0 Q-4 -5 0 0 Q4 -5 8 0" fill="none" stroke="#C9C4BA" strokeWidth="1.4" strokeLinecap="round"/>
                        </g>
                      </g>
                      <g transform="translate(245, 118)">
                        <g className="ed-bird-2">
                          <path d="M-6 0 Q-3 -4 0 0 Q3 -4 6 0" fill="none" stroke="#C9C4BA" strokeWidth="1.2" strokeLinecap="round"/>
                        </g>
                      </g>

                      {/* Layered Malwa Hills */}
                      <path d="M0 214 Q118 164 252 192 T510 176 Q582 168 640 194 L640 270 L0 270Z" fill="#2A302B"/>
                      <path d="M0 214 Q118 164 252 192 T510 176 Q582 168 640 194" fill="none" stroke="#D4A24C" strokeOpacity="0.28" strokeWidth="1.2"/>
                      <path d="M0 238 Q160 196 340 220 T640 206 L640 286 L0 286Z" fill="#222826"/>
                      <path d="M0 238 Q160 196 340 220 T640 206" fill="none" stroke="#53A348" strokeOpacity="0.2" strokeWidth="1"/>

                      {/* Kali Mitti Furrowed Field */}
                      <rect x="0" y="254" width="640" height="146" fill="url(#rap-ed-a-soil)"/>
                      <path d="M0 256 Q320 238 640 258" fill="none" stroke="#D4A24C" strokeOpacity="0.34" strokeWidth="1.3"/>
                      <path d="M0 284 Q310 264 640 290" fill="none" stroke="#363D41" strokeWidth="1.1"/>
                      <path d="M0 318 Q315 296 640 326" fill="none" stroke="#32383C" strokeWidth="1.2"/>
                      <path d="M0 358 Q320 336 640 368" fill="none" stroke="#2D3337" strokeWidth="1.3"/>
                      {/* Perspective engraved woodcut furrows */}
                      <path d="M468 248 L120 400 M468 248 L228 400 M468 248 L338 400 M468 248 L448 400 M468 248 L562 400" stroke="#3A4145" strokeOpacity="0.48" strokeWidth="0.9"/>

                      {/* Back crop wave */}
                      <g transform="translate(286,286)"><g className="anim-origin ed-sway-a"><g className="anim-origin ed-crop-w1"><path d="M0 0 Q2 -20 0 -36" fill="none" stroke="#2F6327" strokeWidth="2.2" strokeLinecap="round"/>
                    <path d="M0 -13 C-14 -14 -20 -19 -11 -22 C-3 -21 0 -17 0 -13Z" fill="#275220"/>
                    <path d="M0 -15 C14 -16 20 -22 11 -24 C3 -23 0 -19 0 -15Z" fill="#3D7E32"/>
                    <path d="M0 -26 C-13 -27 -16 -34 -7 -36 C-1 -34 0 -30 0 -26Z" fill="#3D7E32"/>
                    <path d="M0 -27 C13 -28 16 -35 7 -37 C1 -35 0 -30 0 -27Z" fill="#275220"/>
                    <path d="M0 -35 C-6 -40 0 -45 0 -45 C0 -45 6 -40 0 -35Z" fill="#3D7E32"/></g></g></g><g transform="translate(326,284)"><g className="anim-origin ed-sway-b"><g className="anim-origin ed-crop-w2"><path d="M0 0 Q2 -19 0 -34" fill="none" stroke="#2F6327" strokeWidth="2.2" strokeLinecap="round"/>
                    <path d="M0 -12 C-14 -13 -20 -18 -11 -21 C-3 -20 0 -16 0 -12Z" fill="#275220"/>
                    <path d="M0 -14 C14 -15 20 -20 11 -23 C3 -22 0 -18 0 -14Z" fill="#3D7E32"/>
                    <path d="M0 -24 C-13 -26 -16 -32 -7 -34 C-1 -32 0 -28 0 -24Z" fill="#3D7E32"/>
                    <path d="M0 -25 C13 -27 16 -33 7 -35 C1 -33 0 -29 0 -25Z" fill="#275220"/>
                    <path d="M0 -33 C-6 -38 0 -42 0 -42 C0 -42 6 -38 0 -33Z" fill="#3D7E32"/></g></g></g><g transform="translate(368,282)"><g className="anim-origin ed-sway-a"><g className="anim-origin ed-crop-w1"><path d="M0 0 Q2 -21 0 -38" fill="none" stroke="#2F6327" strokeWidth="2.2" strokeLinecap="round"/>
                    <path d="M0 -14 C-14 -14 -20 -21 -11 -24 C-3 -22 0 -18 0 -14Z" fill="#275220"/>
                    <path d="M0 -16 C14 -17 20 -23 11 -26 C3 -24 0 -21 0 -16Z" fill="#3D7E32"/>
                    <path d="M0 -27 C-13 -29 -16 -36 -7 -38 C-1 -36 0 -31 0 -27Z" fill="#3D7E32"/>
                    <path d="M0 -28 C13 -30 16 -36 7 -39 C1 -36 0 -32 0 -28Z" fill="#275220"/>
                    <path d="M0 -37 C-6 -43 0 -47 0 -47 C0 -47 6 -43 0 -37Z" fill="#3D7E32"/></g></g></g><g transform="translate(412,280)"><g className="anim-origin ed-sway-b"><g className="anim-origin ed-crop-w3"><path d="M0 0 Q2 -20 0 -36" fill="none" stroke="#2F6327" strokeWidth="2.2" strokeLinecap="round"/>
                    <path d="M0 -13 C-14 -14 -20 -19 -11 -22 C-3 -21 0 -17 0 -13Z" fill="#275220"/>
                    <path d="M0 -15 C14 -16 20 -22 11 -24 C3 -23 0 -19 0 -15Z" fill="#3D7E32"/>
                    <path d="M0 -26 C-13 -27 -16 -34 -7 -36 C-1 -34 0 -30 0 -26Z" fill="#3D7E32"/>
                    <path d="M0 -27 C13 -28 16 -35 7 -37 C1 -35 0 -30 0 -27Z" fill="#275220"/>
                    <path d="M0 -35 C-6 -40 0 -45 0 -45 C0 -45 6 -40 0 -35Z" fill="#3D7E32"/></g></g></g><g transform="translate(458,281)"><g className="anim-origin ed-sway-a"><g className="anim-origin ed-crop-w2"><path d="M0 0 Q2 -22 0 -40" fill="none" stroke="#2F6327" strokeWidth="2.2" strokeLinecap="round"/>
                    <path d="M0 -14 C-14 -15 -20 -22 -11 -25 C-3 -23 0 -19 0 -14Z" fill="#275220"/>
                    <path d="M0 -17 C14 -18 20 -24 11 -27 C3 -26 0 -22 0 -17Z" fill="#3D7E32"/>
                    <path d="M0 -29 C-13 -30 -16 -38 -7 -40 C-1 -38 0 -33 0 -29Z" fill="#3D7E32"/>
                    <path d="M0 -30 C13 -31 16 -38 7 -41 C1 -38 0 -34 0 -30Z" fill="#275220"/>
                    <path d="M0 -39 C-6 -45 0 -50 0 -50 C0 -50 6 -45 0 -39Z" fill="#3D7E32"/></g></g></g><g transform="translate(506,284)"><g className="anim-origin ed-sway-b"><g className="anim-origin ed-crop-w1"><path d="M0 0 Q2 -21 0 -38" fill="none" stroke="#2F6327" strokeWidth="2.2" strokeLinecap="round"/>
                    <path d="M0 -14 C-14 -14 -20 -21 -11 -24 C-3 -22 0 -18 0 -14Z" fill="#275220"/>
                    <path d="M0 -16 C14 -17 20 -23 11 -26 C3 -24 0 -21 0 -16Z" fill="#3D7E32"/>
                    <path d="M0 -27 C-13 -29 -16 -36 -7 -38 C-1 -36 0 -31 0 -27Z" fill="#3D7E32"/>
                    <path d="M0 -28 C13 -30 16 -36 7 -39 C1 -36 0 -32 0 -28Z" fill="#275220"/>
                    <path d="M0 -37 C-6 -43 0 -47 0 -47 C0 -47 6 -43 0 -37Z" fill="#3D7E32"/></g></g></g><g transform="translate(554,288)"><g className="anim-origin ed-sway-a"><g className="anim-origin ed-crop-w3"><path d="M0 0 Q2 -20 0 -36" fill="none" stroke="#2F6327" strokeWidth="2.2" strokeLinecap="round"/>
                    <path d="M0 -13 C-14 -14 -20 -19 -11 -22 C-3 -21 0 -17 0 -13Z" fill="#275220"/>
                    <path d="M0 -15 C14 -16 20 -22 11 -24 C3 -23 0 -19 0 -15Z" fill="#3D7E32"/>
                    <path d="M0 -26 C-13 -27 -16 -34 -7 -36 C-1 -34 0 -30 0 -26Z" fill="#3D7E32"/>
                    <path d="M0 -27 C13 -28 16 -35 7 -37 C1 -35 0 -30 0 -27Z" fill="#275220"/>
                    <path d="M0 -35 C-6 -40 0 -45 0 -45 C0 -45 6 -40 0 -35Z" fill="#3D7E32"/></g></g></g>

                      {/* Stylized Indian Farmer Silhouette (Left Midground) */}
                      <g transform="translate(152, 294)">
                        <ellipse cx="-2" cy="4" rx="28" ry="6" fill="#0F1214" opacity="0.72"/>
                        {/* Striding legs */}
                        <path d="M-8 -30 L-12 2 M4 -30 L12 2" stroke="#D8CEBC" strokeWidth="8" strokeLinecap="round"/>
                        <path d="M-15 3 L-7 3 M9 3 L17 3" stroke="#8C672A" strokeWidth="4" strokeLinecap="round"/>
                        {/* Backpack bio-input sprayer tank (clean unbranded) */}
                        <rect x="-24" y="-76" width="16" height="32" rx="4" fill="#2F6327" stroke="#53A348" strokeWidth="1"/>
                        <rect x="-20" y="-81" width="8" height="5" rx="1.5" fill="#D4A24C"/>
                        {/* Kurta torso */}
                        <path d="M-10 -80 L10 -80 L16 -24 L-15 -24Z" fill="#F4EFE6"/>
                        <path d="M-10 -80 L-2 -80 L-4 -24 L-15 -24Z" fill="#DDD3C1"/>
                        {/* Shoulder green gamcha scarf */}
                        <path d="M-9 -80 Q2 -68 12 -74 L9 -60 Q-1 -56 -11 -66Z" fill="#2F6327"/>
                        <path d="M-9 -80 Q-6 -60 -8 -44" fill="none" stroke="#4C9641" strokeWidth="3.5" strokeLinecap="round"/>
                        {/* Head (subtle side profile looking right across field) & Harvest Gold Pagdi turban */}
                        <circle cx="2" cy="-94" r="10.5" fill="#9E6B47"/>
                        <path d="M11.5 -95 Q14.5 -93.5 11.5 -91" fill="#9E6B47"/>
                        <path d="M-10 -96 Q-10 -114 4 -113 Q16 -112 15 -97 Q4 -94 -10 -96Z" fill="#D4A24C"/>
                        <path d="M-8 -102 Q3 -109 13 -101" fill="none" stroke="#B8862D" strokeWidth="1.5"/>
                        <path d="M-7 -98 Q3 -103 13 -97" fill="none" stroke="#E5B75B" strokeWidth="1.2"/>
                        {/* Back arm holding tank strap */}
                        <path d="M-7 -74 L-15 -58 L-6 -52" fill="none" stroke="#E5DDD0" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round"/>
                        {/* Animated Front Arm holding brass spray lance (pivot at exact shoulder 0,0) */}
                        <g transform="translate(8, -74)">
                          <g className="anim-origin ed-arm">
                            <path d="M0 0 Q14 14 28 13" fill="none" stroke="#F4EFE6" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"/>
                            <path d="M23 12 L94 38" stroke="#D4A24C" strokeWidth="2.4" strokeLinecap="round"/>
                            <circle cx="29" cy="13.5" r="3.6" fill="#9E6B47"/>
                            <circle cx="95" cy="38.5" r="2.6" fill="#E5B75B"/>
                            {/* Nutrient Mist Arcs */}
                            <g transform="translate(97, 39)">
                              <path className="ed-mist-1" d="M2 -2 Q22 -8 40 2 M4 4 Q24 8 38 22" fill="none" stroke="#7AD66E" strokeWidth="1.5" strokeDasharray="3 4" strokeLinecap="round"/>
                              <path className="ed-mist-2" d="M4 0 Q28 -2 50 12 M6 6 Q26 16 42 30" fill="none" stroke="#E5B75B" strokeWidth="1.3" strokeDasharray="2 5" strokeLinecap="round"/>
                              <circle className="ed-drop" cx="10" cy="2" r="2" fill="#7AD66E"/>
                              <circle className="ed-drop" cx="18" cy="8" r="1.8" fill="#E5B75B"/>
                              <circle className="ed-drop" cx="14" cy="14" r="1.6" fill="#7AD66E"/>
                            </g>
                          </g>
                        </g>
                      </g>

                      {/* Midground wheat wave */}
                      <g transform="translate(252,316)"><g className="anim-origin ed-sway-b"><g className="anim-origin ed-crop-w1"><path d="M0 0 Q3 -34 6 -62" fill="none" stroke="#8D994B" strokeWidth="2.1" strokeLinecap="round"/>
                    <g transform="translate(6, -62) rotate(10)">
                      <path d="M0 24 C-6 18 -6 10 0 12 C6 10 6 18 0 24Z" fill="#D4A24C"/>
                      <path d="M0 15 C-6 9 -6 1 0 3 C6 1 6 9 0 15Z" fill="#D4A24C"/>
                      <path d="M0 6 C-5 0 -5 -8 0 -6 C5 -8 5 0 0 6Z" fill="#D4A24C"/>
                      <path d="M0 -6 L-2 -14 M0 -6 L2 -14 M0 -8 L0 -17" stroke="#D4A24C" strokeWidth="1.1" strokeLinecap="round"/>
                    </g></g></g></g><g transform="translate(304,318)"><g className="anim-origin ed-sway-a"><g className="anim-origin ed-crop-w2"><path d="M0 0 Q4 -38 9 -70" fill="none" stroke="#8D994B" strokeWidth="2.1" strokeLinecap="round"/>
                    <g transform="translate(9, -70) rotate(10)">
                      <path d="M0 24 C-6 18 -6 10 0 12 C6 10 6 18 0 24Z" fill="#D4A24C"/>
                      <path d="M0 15 C-6 9 -6 1 0 3 C6 1 6 9 0 15Z" fill="#D4A24C"/>
                      <path d="M0 6 C-5 0 -5 -8 0 -6 C5 -8 5 0 0 6Z" fill="#D4A24C"/>
                      <path d="M0 -6 L-2 -14 M0 -6 L2 -14 M0 -8 L0 -17" stroke="#D4A24C" strokeWidth="1.1" strokeLinecap="round"/>
                    </g></g></g></g><g transform="translate(352,315)"><g className="anim-origin ed-sway-b"><g className="anim-origin ed-crop-w1"><path d="M0 0 Q-3 -37 -6 -68" fill="none" stroke="#8D994B" strokeWidth="2.1" strokeLinecap="round"/>
                    <g transform="translate(-6, -68) rotate(-10)">
                      <path d="M0 24 C-6 18 -6 10 0 12 C6 10 6 18 0 24Z" fill="#D4A24C"/>
                      <path d="M0 15 C-6 9 -6 1 0 3 C6 1 6 9 0 15Z" fill="#D4A24C"/>
                      <path d="M0 6 C-5 0 -5 -8 0 -6 C5 -8 5 0 0 6Z" fill="#D4A24C"/>
                      <path d="M0 -6 L-2 -14 M0 -6 L2 -14 M0 -8 L0 -17" stroke="#D4A24C" strokeWidth="1.1" strokeLinecap="round"/>
                    </g></g></g></g><g transform="translate(402,316)"><g className="anim-origin ed-sway-a"><g className="anim-origin ed-crop-w3"><path d="M0 0 Q5 -41 10 -74" fill="none" stroke="#8D994B" strokeWidth="2.1" strokeLinecap="round"/>
                    <g transform="translate(10, -74) rotate(10)">
                      <path d="M0 24 C-6 18 -6 10 0 12 C6 10 6 18 0 24Z" fill="#D4A24C"/>
                      <path d="M0 15 C-6 9 -6 1 0 3 C6 1 6 9 0 15Z" fill="#D4A24C"/>
                      <path d="M0 6 C-5 0 -5 -8 0 -6 C5 -8 5 0 0 6Z" fill="#D4A24C"/>
                      <path d="M0 -6 L-2 -14 M0 -6 L2 -14 M0 -8 L0 -17" stroke="#D4A24C" strokeWidth="1.1" strokeLinecap="round"/>
                    </g></g></g></g><g transform="translate(448,318)"><g className="anim-origin ed-sway-b"><g className="anim-origin ed-crop-w2"><path d="M0 0 Q-3 -36 -7 -66" fill="none" stroke="#8D994B" strokeWidth="2.1" strokeLinecap="round"/>
                    <g transform="translate(-7, -66) rotate(-10)">
                      <path d="M0 24 C-6 18 -6 10 0 12 C6 10 6 18 0 24Z" fill="#D4A24C"/>
                      <path d="M0 15 C-6 9 -6 1 0 3 C6 1 6 9 0 15Z" fill="#D4A24C"/>
                      <path d="M0 6 C-5 0 -5 -8 0 -6 C5 -8 5 0 0 6Z" fill="#D4A24C"/>
                      <path d="M0 -6 L-2 -14 M0 -6 L2 -14 M0 -8 L0 -17" stroke="#D4A24C" strokeWidth="1.1" strokeLinecap="round"/>
                    </g></g></g></g><g transform="translate(500,320)"><g className="anim-origin ed-sway-a"><g className="anim-origin ed-crop-w1"><path d="M0 0 Q4 -42 8 -76" fill="none" stroke="#8D994B" strokeWidth="2.1" strokeLinecap="round"/>
                    <g transform="translate(8, -76) rotate(10)">
                      <path d="M0 24 C-6 18 -6 10 0 12 C6 10 6 18 0 24Z" fill="#D4A24C"/>
                      <path d="M0 15 C-6 9 -6 1 0 3 C6 1 6 9 0 15Z" fill="#D4A24C"/>
                      <path d="M0 6 C-5 0 -5 -8 0 -6 C5 -8 5 0 0 6Z" fill="#D4A24C"/>
                      <path d="M0 -6 L-2 -14 M0 -6 L2 -14 M0 -8 L0 -17" stroke="#D4A24C" strokeWidth="1.1" strokeLinecap="round"/>
                    </g></g></g></g><g transform="translate(548,320)"><g className="anim-origin ed-sway-b"><g className="anim-origin ed-crop-w3"><path d="M0 0 Q-3 -37 -6 -68" fill="none" stroke="#8D994B" strokeWidth="2.1" strokeLinecap="round"/>
                    <g transform="translate(-6, -68) rotate(-10)">
                      <path d="M0 24 C-6 18 -6 10 0 12 C6 10 6 18 0 24Z" fill="#D4A24C"/>
                      <path d="M0 15 C-6 9 -6 1 0 3 C6 1 6 9 0 15Z" fill="#D4A24C"/>
                      <path d="M0 6 C-5 0 -5 -8 0 -6 C5 -8 5 0 0 6Z" fill="#D4A24C"/>
                      <path d="M0 -6 L-2 -14 M0 -6 L2 -14 M0 -8 L0 -17" stroke="#D4A24C" strokeWidth="1.1" strokeLinecap="round"/>
                    </g></g></g></g><g transform="translate(592,322)"><g className="anim-origin ed-sway-a"><g className="anim-origin ed-crop-w2"><path d="M0 0 Q-4 -34 -9 -62" fill="none" stroke="#8D994B" strokeWidth="2.1" strokeLinecap="round"/>
                    <g transform="translate(-9, -62) rotate(-10)">
                      <path d="M0 24 C-6 18 -6 10 0 12 C6 10 6 18 0 24Z" fill="#D4A24C"/>
                      <path d="M0 15 C-6 9 -6 1 0 3 C6 1 6 9 0 15Z" fill="#D4A24C"/>
                      <path d="M0 6 C-5 0 -5 -8 0 -6 C5 -8 5 0 0 6Z" fill="#D4A24C"/>
                      <path d="M0 -6 L-2 -14 M0 -6 L2 -14 M0 -8 L0 -17" stroke="#D4A24C" strokeWidth="1.1" strokeLinecap="round"/>
                    </g></g></g></g>

                      {/* Foreground lush harvest wave */}
                      <g transform="translate(66,366)"><g className="anim-origin ed-sway-a"><g className="anim-origin ed-crop-w3"><path d="M0 0 Q5 -45 10 -82" fill="none" stroke="#A69E4B" strokeWidth="2.1" strokeLinecap="round"/>
                    <g transform="translate(10, -82) rotate(10)">
                      <path d="M0 24 C-6 18 -6 10 0 12 C6 10 6 18 0 24Z" fill="#E5B75B"/>
                      <path d="M0 15 C-6 9 -6 1 0 3 C6 1 6 9 0 15Z" fill="#E5B75B"/>
                      <path d="M0 6 C-5 0 -5 -8 0 -6 C5 -8 5 0 0 6Z" fill="#E5B75B"/>
                      <path d="M0 -6 L-2 -14 M0 -6 L2 -14 M0 -8 L0 -17" stroke="#E5B75B" strokeWidth="1.1" strokeLinecap="round"/>
                    </g></g></g></g><g transform="translate(104,368)"><g className="anim-origin ed-sway-b"><g className="anim-origin ed-crop-w2"><path d="M0 0 Q2 -29 0 -52" fill="none" stroke="#3E7B32" strokeWidth="2.2" strokeLinecap="round"/>
                    <path d="M0 -19 C-14 -20 -20 -28 -11 -32 C-3 -30 0 -25 0 -19Z" fill="#2F6327"/>
                    <path d="M0 -22 C14 -23 20 -31 11 -35 C3 -33 0 -28 0 -22Z" fill="#53A348"/>
                    <path d="M0 -37 C-13 -40 -16 -49 -7 -52 C-1 -49 0 -43 0 -37Z" fill="#53A348"/>
                    <path d="M0 -38 C13 -41 16 -50 7 -53 C1 -50 0 -44 0 -38Z" fill="#2F6327"/>
                    <path d="M0 -51 C-6 -58 0 -64 0 -64 C0 -64 6 -58 0 -51Z" fill="#53A348"/></g></g></g><g transform="translate(272,362)"><g className="anim-origin ed-sway-a"><g className="anim-origin ed-crop-w1"><path d="M0 0 Q2 -33 0 -60" fill="none" stroke="#3E7B32" strokeWidth="2.2" strokeLinecap="round"/>
                    <path d="M0 -22 C-14 -23 -20 -32 -11 -37 C-3 -35 0 -29 0 -22Z" fill="#2F6327"/>
                    <path d="M0 -25 C14 -26 20 -36 11 -41 C3 -38 0 -32 0 -25Z" fill="#53A348"/>
                    <path d="M0 -43 C-13 -46 -16 -56 -7 -60 C-1 -56 0 -49 0 -43Z" fill="#53A348"/>
                    <path d="M0 -44 C13 -47 16 -58 7 -61 C1 -58 0 -50 0 -44Z" fill="#2F6327"/>
                    <path d="M0 -59 C-6 -67 0 -74 0 -74 C0 -74 6 -67 0 -59Z" fill="#53A348"/></g></g></g><g transform="translate(326,366)"><g className="anim-origin ed-sway-b"><g className="anim-origin ed-crop-w2"><path d="M0 0 Q-4 -51 -8 -92" fill="none" stroke="#A69E4B" strokeWidth="2.1" strokeLinecap="round"/>
                    <g transform="translate(-8, -92) rotate(-10)">
                      <path d="M0 24 C-6 18 -6 10 0 12 C6 10 6 18 0 24Z" fill="#E5B75B"/>
                      <path d="M0 15 C-6 9 -6 1 0 3 C6 1 6 9 0 15Z" fill="#E5B75B"/>
                      <path d="M0 6 C-5 0 -5 -8 0 -6 C5 -8 5 0 0 6Z" fill="#E5B75B"/>
                      <path d="M0 -6 L-2 -14 M0 -6 L2 -14 M0 -8 L0 -17" stroke="#E5B75B" strokeWidth="1.1" strokeLinecap="round"/>
                    </g></g></g></g><g transform="translate(382,364)"><g className="anim-origin ed-sway-a"><g className="anim-origin ed-crop-w1"><path d="M0 0 Q2 -32 0 -58" fill="none" stroke="#3E7B32" strokeWidth="2.2" strokeLinecap="round"/>
                    <path d="M0 -21 C-14 -22 -20 -31 -11 -36 C-3 -34 0 -28 0 -21Z" fill="#2F6327"/>
                    <path d="M0 -24 C14 -26 20 -35 11 -39 C3 -37 0 -31 0 -24Z" fill="#53A348"/>
                    <path d="M0 -42 C-13 -44 -16 -55 -7 -58 C-1 -55 0 -48 0 -42Z" fill="#53A348"/>
                    <path d="M0 -43 C13 -45 16 -56 7 -59 C1 -56 0 -49 0 -43Z" fill="#2F6327"/>
                    <path d="M0 -57 C-6 -65 0 -72 0 -72 C0 -72 6 -65 0 -57Z" fill="#53A348"/></g></g></g><g transform="translate(438,368)"><g className="anim-origin ed-sway-b"><g className="anim-origin ed-crop-w3"><path d="M0 0 Q5 -53 10 -96" fill="none" stroke="#A69E4B" strokeWidth="2.1" strokeLinecap="round"/>
                    <g transform="translate(10, -96) rotate(10)">
                      <path d="M0 24 C-6 18 -6 10 0 12 C6 10 6 18 0 24Z" fill="#E5B75B"/>
                      <path d="M0 15 C-6 9 -6 1 0 3 C6 1 6 9 0 15Z" fill="#E5B75B"/>
                      <path d="M0 6 C-5 0 -5 -8 0 -6 C5 -8 5 0 0 6Z" fill="#E5B75B"/>
                      <path d="M0 -6 L-2 -14 M0 -6 L2 -14 M0 -8 L0 -17" stroke="#E5B75B" strokeWidth="1.1" strokeLinecap="round"/>
                    </g></g></g></g><g transform="translate(496,366)"><g className="anim-origin ed-sway-a"><g className="anim-origin ed-crop-w2"><path d="M0 0 Q2 -35 0 -64" fill="none" stroke="#3E7B32" strokeWidth="2.2" strokeLinecap="round"/>
                    <path d="M0 -23 C-14 -24 -20 -35 -11 -40 C-3 -37 0 -31 0 -23Z" fill="#2F6327"/>
                    <path d="M0 -27 C14 -28 20 -38 11 -44 C3 -41 0 -35 0 -27Z" fill="#53A348"/>
                    <path d="M0 -46 C-13 -49 -16 -60 -7 -64 C-1 -60 0 -52 0 -46Z" fill="#53A348"/>
                    <path d="M0 -47 C13 -50 16 -61 7 -65 C1 -61 0 -54 0 -47Z" fill="#2F6327"/>
                    <path d="M0 -63 C-6 -72 0 -79 0 -79 C0 -79 6 -72 0 -63Z" fill="#53A348"/></g></g></g><g transform="translate(556,368)"><g className="anim-origin ed-sway-b"><g className="anim-origin ed-crop-w1"><path d="M0 0 Q-4 -50 -10 -90" fill="none" stroke="#A69E4B" strokeWidth="2.1" strokeLinecap="round"/>
                    <g transform="translate(-10, -90) rotate(-10)">
                      <path d="M0 24 C-6 18 -6 10 0 12 C6 10 6 18 0 24Z" fill="#E5B75B"/>
                      <path d="M0 15 C-6 9 -6 1 0 3 C6 1 6 9 0 15Z" fill="#E5B75B"/>
                      <path d="M0 6 C-5 0 -5 -8 0 -6 C5 -8 5 0 0 6Z" fill="#E5B75B"/>
                      <path d="M0 -6 L-2 -14 M0 -6 L2 -14 M0 -8 L0 -17" stroke="#E5B75B" strokeWidth="1.1" strokeLinecap="round"/>
                    </g></g></g></g><g transform="translate(602,370)"><g className="anim-origin ed-sway-a"><g className="anim-origin ed-crop-w3"><path d="M0 0 Q2 -30 0 -54" fill="none" stroke="#3E7B32" strokeWidth="2.2" strokeLinecap="round"/>
                    <path d="M0 -19 C-14 -21 -20 -29 -11 -33 C-3 -31 0 -26 0 -19Z" fill="#2F6327"/>
                    <path d="M0 -23 C14 -24 20 -32 11 -37 C3 -35 0 -29 0 -23Z" fill="#53A348"/>
                    <path d="M0 -39 C-13 -41 -16 -51 -7 -54 C-1 -51 0 -44 0 -39Z" fill="#53A348"/>
                    <path d="M0 -40 C13 -42 16 -52 7 -55 C1 -52 0 -45 0 -40Z" fill="#2F6327"/>
                    <path d="M0 -53 C-6 -60 0 -67 0 -67 C0 -67 6 -60 0 -53Z" fill="#53A348"/></g></g></g>

                      {/* Rising golden harvest motes */}
                      <circle className="ed-mote-a" cx="318" cy="272" r="2.6" fill="#E5B75B"/>
                      <circle className="ed-mote-b" cx="426" cy="252" r="2.2" fill="#7AD66E"/>
                      <circle className="ed-mote-a" cx="518" cy="240" r="2.8" fill="#E5B75B"/>
                      <circle className="ed-mote-b" cx="368" cy="212" r="2" fill="#E5B75B"/>
                      <circle className="ed-mote-a" cx="566" cy="264" r="2.2" fill="#7AD66E"/>

                      {/* Clean dark soil base bevel */}
                      <path d="M0 368 Q180 356 360 368 T640 364 L640 400 L0 400Z" fill="#16191B"/>
                      <path d="M0 368 Q180 356 360 368 T640 364" fill="none" stroke="#3A4145" strokeWidth="1"/>
                    </g>
                  </svg>
  );
}
