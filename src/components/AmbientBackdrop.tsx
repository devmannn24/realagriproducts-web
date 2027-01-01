"use client";

import type { RefObject } from "react";

interface DriftLeafProps {
  className: string;
  fill: string;
  veinStroke: string;
}

function DriftLeaf({ className, fill, veinStroke }: DriftLeafProps) {
  return (
    <svg className={className} viewBox="0 0 36 22" fill="none" aria-hidden="true">
      <path d="M5 11C10 3.5 23 3.5 32 11C23 18.5 10 18.5 5 11Z" fill={fill} />
      <path
        d="M1.5 11H28M12 11L17 7.3M16.5 11L21.5 14.7M21.5 11L25 8.5"
        stroke={veinStroke}
        strokeWidth="1"
        strokeLinecap="round"
      />
    </svg>
  );
}

interface FieldStalksProps {
  className: string;
  goldStroke: string;
  leafStroke: string;
}

function FieldStalksLeft({ className, goldStroke, leafStroke }: FieldStalksProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 112 156"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M24 156C25 116 32 76 46 32" stroke={goldStroke} strokeWidth="1.5" />
      <path
        d="M31 102c-9-1-15-7-15-15 8 1 14 7 15 15Zm2-16c9-3 13-11 12-19-8 3-13 11-12 19Zm5-18c-8-2-13-8-12-16 8 2 13 8 12 16Zm3-14c8-3 12-10 11-18-8 3-12 10-11 18ZM46 32l4-11M44 37l-7-9"
        stroke={goldStroke}
        strokeWidth="1.3"
      />
      <path d="M62 156C63 122 57 92 48 64" stroke={leafStroke} strokeWidth="1.4" />
      <path
        d="M58 118c-8-1-13-7-12-14 7 1 12 7 12 14Zm-4-20c8-3 11-9 9-16-7 2-10 9-9 16Zm-6-34c-5-8-3-16 3-20 4 7 3 15-3 20Z"
        stroke={leafStroke}
        strokeWidth="1.25"
      />
    </svg>
  );
}

function FieldStalksRight({ className, goldStroke, leafStroke }: FieldStalksProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 124 170"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M98 170C97 126 88 82 72 34" stroke={goldStroke} strokeWidth="1.5" />
      <path
        d="M90 112c9-2 15-8 14-16-8 1-14 8-14 16Zm-3-18c-9-3-13-11-12-19 8 3 13 11 12 19Zm-5-19c8-2 13-9 12-17-8 2-13 9-12 17Zm-4-17c-8-3-12-10-11-18 8 3 12 10 11 18ZM72 34l-5-12M75 40l7-10"
        stroke={goldStroke}
        strokeWidth="1.3"
      />
      <path d="M52 170C53 134 61 102 72 70" stroke={leafStroke} strokeWidth="1.4" />
      <path
        d="M58 128c8-1 14-7 13-15-8 1-13 7-13 15Zm5-22c-8-3-11-9-9-16 7 2 10 9 9 16Zm9-36c5-8 3-17-4-21-4 7-3 16 4 21Z"
        stroke={leafStroke}
        strokeWidth="1.25"
      />
    </svg>
  );
}

function FieldStalksTopRight({ className }: { className: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 124 170"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M98 0C96 42 86 86 70 132" stroke="#9E6E1E" strokeWidth="1.5" />
      <path
        d="M89 54c9 2 15 8 14 16-8-1-14-8-14-16Zm-3 18c-9 3-13 11-12 19 8-3 13-11 12-19Zm-5 19c8 2 13 9 12 17-8-2-13-9-12-17Zm-4 17c-8 3-12 10-11 18 8-3 12-10 11-18ZM70 132l-5 12M73 126l7 10"
        stroke="#9E6E1E"
        strokeWidth="1.3"
      />
      <path d="M52 0C54 34 62 66 72 98" stroke="#276236" strokeWidth="1.4" />
      <path
        d="M58 42c8 1 14 7 13 15-8-1-14-8-13-15Zm5 22c-8 3-11 9-9 16 7-2 10-9 9-16Zm9 34c5 8 3 17-4 21-4-7-3-16 4-21Z"
        stroke="#276236"
        strokeWidth="1.25"
      />
    </svg>
  );
}

interface BreezeContainerProps {
  containerRef?: RefObject<HTMLDivElement | null>;
}

export function HeroBreezeBack({ containerRef }: BreezeContainerProps) {
  return (
    <div className="breeze-layer breeze-back" id="hero-breeze-back" ref={containerRef} aria-hidden="true">
      <DriftLeaf className="drift-leaf dl-1" fill="#49A353" veinStroke="rgba(252,251,248,0.5)" />
      <DriftLeaf className="drift-leaf dl-2" fill="#EBC46D" veinStroke="rgba(252,251,248,0.48)" />
      <DriftLeaf className="drift-leaf dl-3" fill="#65B869" veinStroke="rgba(252,251,248,0.5)" />
      <DriftLeaf className="drift-leaf dl-4" fill="#49A353" veinStroke="rgba(252,251,248,0.48)" />
      <DriftLeaf className="drift-leaf dl-5" fill="#EBC46D" veinStroke="rgba(252,251,248,0.5)" />
      <span className="harvest-mote hm-1" />
      <span className="harvest-mote hm-2" />
      <span className="harvest-mote hm-3" />
      <span className="harvest-mote hm-4" />
      <span className="harvest-mote hm-5" />
      <span className="harvest-mote hm-6" />
      <span className="harvest-mote hm-7" />
      <span className="harvest-mote hm-8" />
      <span className="harvest-mote hm-9" />
      <span className="harvest-mote hm-10" />
      <FieldStalksLeft className="field-stalks fs-left" goldStroke="#D8A84E" leafStroke="#49A353" />
      <FieldStalksRight className="field-stalks fs-right" goldStroke="#D8A84E" leafStroke="#49A353" />
    </div>
  );
}

export function HeroBreezeFront({ containerRef }: BreezeContainerProps) {
  return (
    <div className="breeze-layer breeze-front" id="hero-breeze-front" ref={containerRef} aria-hidden="true">
      <DriftLeaf className="drift-leaf dl-f1" fill="#65B869" veinStroke="rgba(252,251,248,0.55)" />
      <DriftLeaf className="drift-leaf dl-f2" fill="#EBC46D" veinStroke="rgba(252,251,248,0.55)" />
    </div>
  );
}

export function CatalogAmbientBackdrop() {
  return (
    <>
      <div className="ivory-contours" aria-hidden="true">
        <svg viewBox="0 0 760 440" fill="none">
          <path d="M120 -18C260 46 390 108 552 86C654 72 722 44 792 54" stroke="#D9D2C1" strokeWidth="1.25" />
          <path d="M74 28C226 98 378 164 560 138C666 122 730 96 798 110" stroke="rgba(158, 110, 30, 0.22)" strokeWidth="1.1" />
          <path d="M16 96C188 176 368 238 564 204C668 186 734 162 802 178" stroke="#D9D2C1" strokeWidth="1.15" />
          <path d="M-24 176C166 260 356 318 576 276C674 258 738 236 806 252" stroke="rgba(158, 110, 30, 0.18)" strokeWidth="1.05" />
        </svg>
      </div>
      <div className="breeze-layer breeze-back breeze-light" id="catalog-breeze" aria-hidden="true">
        <DriftLeaf className="drift-leaf dl-l1" fill="#276236" veinStroke="rgba(252,251,248,0.62)" />
        <DriftLeaf className="drift-leaf dl-l2" fill="#9E6E1E" veinStroke="rgba(252,251,248,0.6)" />
        <DriftLeaf className="drift-leaf dl-l3" fill="#337A44" veinStroke="rgba(252,251,248,0.6)" />
        <DriftLeaf className="drift-leaf dl-l4" fill="#B8862D" veinStroke="rgba(252,251,248,0.62)" />
        <span className="harvest-mote mote-light hm-l1" />
        <span className="harvest-mote mote-light hm-l2" />
        <span className="harvest-mote mote-light hm-l3" />
        <span className="harvest-mote mote-light hm-l4" />
        <span className="harvest-mote mote-light hm-l5" />
        <span className="harvest-mote mote-light hm-l6" />
        <FieldStalksTopRight className="field-stalks fs-cat-tr" />
      </div>
    </>
  );
}

export function DealerAmbientBackdrop() {
  return (
    <>
      <div className="dealer-horizon-bar" aria-hidden="true" />
      <div className="ivory-contours ivory-contours-dealer" aria-hidden="true">
        <svg viewBox="0 0 680 380" fill="none">
          <path d="M-30 58C124 12 284 44 434 114C540 162 612 184 708 164" stroke="#D9D2C1" strokeWidth="1.2" />
          <path d="M-36 126C136 74 300 106 456 178C560 226 626 244 716 226" stroke="rgba(158, 110, 30, 0.24)" strokeWidth="1.05" />
          <path d="M-42 204C144 150 318 182 478 250C574 292 634 306 720 292" stroke="#D9D2C1" strokeWidth="1.15" />
        </svg>
      </div>
      <div className="breeze-layer breeze-back breeze-light" id="dealer-breeze" aria-hidden="true">
        <DriftLeaf className="drift-leaf dl-d1" fill="#337A44" veinStroke="rgba(252,251,248,0.62)" />
        <DriftLeaf className="drift-leaf dl-d2" fill="#9E6E1E" veinStroke="rgba(252,251,248,0.6)" />
        <DriftLeaf className="drift-leaf dl-d3" fill="#276236" veinStroke="rgba(252,251,248,0.62)" />
        <span className="harvest-mote mote-light hm-d1" />
        <span className="harvest-mote mote-light hm-d2" />
        <span className="harvest-mote mote-light hm-d3" />
        <span className="harvest-mote mote-light hm-d4" />
        <FieldStalksLeft className="field-stalks fs-dealer-bl" goldStroke="#9E6E1E" leafStroke="#276236" />
        <FieldStalksRight className="field-stalks fs-dealer-br" goldStroke="#9E6E1E" leafStroke="#276236" />
      </div>
    </>
  );
}

export function FooterAmbientBackdrop() {
  return (
    <div className="breeze-layer breeze-back footer-breeze" id="footer-breeze" aria-hidden="true">
      <DriftLeaf className="drift-leaf dl-foot-1" fill="#49A353" veinStroke="rgba(252,251,248,0.48)" />
      <DriftLeaf className="drift-leaf dl-foot-2" fill="#EBC46D" veinStroke="rgba(252,251,248,0.45)" />
      <span className="harvest-mote hm-f1" />
      <span className="harvest-mote hm-f2" />
      <span className="harvest-mote hm-f3" />
      <span className="harvest-mote hm-f4" />
      <span className="harvest-mote hm-f5" />
    </div>
  );
}
