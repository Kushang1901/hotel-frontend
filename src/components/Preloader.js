"use client";

import React, { useState, useEffect, useCallback } from "react";
import { usePathname } from "next/navigation";
import styles from "./Preloader.module.css";

const STUD_COUNT = 10;

function CornerPaisley({ className }) {
  return (
    <svg className={className} viewBox="0 0 64 64" aria-hidden="true">
      <path
        d="M6 58 V16 C6 10 10 6 16 6 H58"
        fill="none"
        stroke="#ffd700"
        strokeWidth="2"
        strokeOpacity="0.85"
      />
      <path
        d="M14 48 C14 26 24 16 46 14 C36 22 30 30 28 42 C24 38 19 42 14 48 Z"
        fill="#caa035"
        fillOpacity="0.45"
        stroke="#ffd700"
        strokeWidth="1.3"
      />
      <circle cx="18" cy="18" r="4.5" fill="#ffd700" fillOpacity="0.85" />
      <circle cx="32" cy="14" r="2.2" fill="#caa035" />
      <circle cx="14" cy="32" r="2.2" fill="#caa035" />
    </svg>
  );
}

function RoyalMehrabArch({ idSuffix }) {
  return (
    <div className={styles.topArchWrap}>
      <svg
        className={styles.topArchSvg}
        viewBox="0 0 420 140"
        preserveAspectRatio="xMidYMid meet"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`archGold-${idSuffix}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#caa035" stopOpacity="0.85" />
            <stop offset="50%" stopColor="#ffd700" stopOpacity="1" />
            <stop offset="100%" stopColor="#caa035" stopOpacity="0.85" />
          </linearGradient>
        </defs>

        {/* Central Kalash / Lotus Finial */}
        <path
          d="M210 6 L216 20 L210 28 L204 20 Z"
          fill="#ffd700"
          fillOpacity="0.9"
        />
        <circle cx="210" cy="34" r="5" fill="#caa035" stroke="#ffd700" strokeWidth="1.2" />

        {/* Cusped Rajputana / Mughal Scalloped Arch */}
        <path
          d="M20 128 Q38 82 72 86 Q95 54 132 62 Q158 34 190 44 Q210 26 230 44 Q262 34 288 62 Q325 54 348 86 Q382 82 400 128"
          fill="rgba(59, 0, 0, 0.35)"
          stroke={`url(#archGold-${idSuffix})`}
          strokeWidth="2.8"
        />
        <path
          d="M36 128 Q52 92 82 96 Q104 68 138 74 Q162 48 192 56 Q210 40 228 56 Q258 48 282 74 Q316 68 338 96 Q368 92 384 128"
          fill="none"
          stroke="#caa035"
          strokeWidth="1.4"
          strokeOpacity="0.75"
        />

        {/* Hanging Toran Festoons & Bells */}
        <path
          d="M64 102 Q112 128 160 98 Q210 126 260 98 Q308 128 356 102"
          fill="none"
          stroke="#ffd700"
          strokeWidth="1.3"
          strokeDasharray="4 3"
          strokeOpacity="0.75"
        />
        <circle cx="112" cy="116" r="3.5" fill="#ffd700" fillOpacity="0.85" />
        <circle cx="210" cy="113" r="4.5" fill="#ffd700" fillOpacity="0.9" />
        <circle cx="308" cy="116" r="3.5" fill="#ffd700" fillOpacity="0.85" />
      </svg>
    </div>
  );
}

function LotusMandala() {
  const outerPetals = Array.from({ length: 12 }, (_, i) => i * 30);
  const innerPetals = Array.from({ length: 8 }, (_, i) => i * 45);

  return (
    <svg className={styles.mandalaSvg} viewBox="0 0 200 200" aria-hidden="true">
      <circle cx="100" cy="100" r="88" fill="none" stroke="#caa035" strokeWidth="1.2" strokeOpacity="0.55" />
      <circle cx="100" cy="100" r="80" fill="none" stroke="#ffd700" strokeWidth="1" strokeDasharray="3 4" strokeOpacity="0.65" />

      {/* Outer 12 Lotus Petals */}
      {outerPetals.map((deg) => (
        <path
          key={`outer-${deg}`}
          d="M100 18 C110 38 112 56 100 74 C88 56 90 38 100 18 Z"
          fill="rgba(202, 160, 53, 0.2)"
          stroke="#caa035"
          strokeWidth="1.4"
          transform={`rotate(${deg} 100 100)`}
        />
      ))}

      {/* Inner 8 Lotus Petals */}
      {innerPetals.map((deg) => (
        <path
          key={`inner-${deg}`}
          d="M100 44 C108 60 108 74 100 88 C92 74 92 60 100 44 Z"
          fill="rgba(255, 215, 0, 0.22)"
          stroke="#ffd700"
          strokeWidth="1.2"
          transform={`rotate(${deg} 100 100)`}
        />
      ))}

      {/* Center Bindu & Lotus Core */}
      <circle cx="100" cy="100" r="18" fill="#5c0000" stroke="#ffd700" strokeWidth="1.8" />
      <circle cx="100" cy="100" r="8" fill="#ffd700" fillOpacity="0.85" />
    </svg>
  );
}

function ChakraGeometric() {
  const spokes = Array.from({ length: 8 }, (_, i) => i * 45);

  return (
    <svg className={styles.mandalaSvg} viewBox="0 0 200 200" aria-hidden="true">
      {/* 8-Pointed Indian Star (Ashtalakshmi / Rangoli Geometry) */}
      <rect
        x="38"
        y="38"
        width="124"
        height="124"
        fill="rgba(202, 160, 53, 0.1)"
        stroke="#caa035"
        strokeWidth="1.5"
      />
      <rect
        x="38"
        y="38"
        width="124"
        height="124"
        fill="rgba(202, 160, 53, 0.1)"
        stroke="#ffd700"
        strokeWidth="1.3"
        transform="rotate(45 100 100)"
      />

      <circle cx="100" cy="100" r="54" fill="#5c0000" fillOpacity="0.65" stroke="#caa035" strokeWidth="1.6" />
      <circle cx="100" cy="100" r="44" fill="none" stroke="#ffd700" strokeWidth="1" strokeDasharray="2 4" />

      {spokes.map((deg) => (
        <g key={`spoke-${deg}`} transform={`rotate(${deg} 100 100)`}>
          <line x1="100" y1="56" x2="100" y2="144" stroke="#caa035" strokeWidth="1.1" strokeOpacity="0.6" />
          <circle cx="100" cy="48" r="3" fill="#ffd700" fillOpacity="0.85" />
        </g>
      ))}

      <circle cx="100" cy="100" r="14" fill="#880000" stroke="#ffd700" strokeWidth="1.8" />
      <circle cx="100" cy="100" r="5.5" fill="#fdf8f1" fillOpacity="0.9" />
    </svg>
  );
}

function BrassKnocker() {
  return (
    <svg className={styles.knockerWrap} viewBox="0 0 60 84" aria-hidden="true">
      {/* Ornate Backplate */}
      <circle cx="30" cy="24" r="16" fill="#5c0000" stroke="#ffd700" strokeWidth="2.5" />
      <circle cx="30" cy="24" r="9" fill="#caa035" />
      <circle cx="30" cy="24" r="4" fill="#fdf8f1" />
      {/* Hanging Heavy Brass Ring (Kadi) */}
      <circle
        cx="30"
        cy="50"
        r="20"
        fill="none"
        stroke="#ffd700"
        strokeWidth="5"
      />
      <circle
        cx="30"
        cy="50"
        r="20"
        fill="none"
        stroke="#880000"
        strokeWidth="1"
        strokeOpacity="0.45"
      />
    </svg>
  );
}

function PalaceDoorPanel({ side }) {
  const isLeft = side === "left";

  return (
    <div className={`${styles.door} ${isLeft ? styles.doorLeft : styles.doorRight}`}>
      <div className={styles.latticePattern} />

      <div className={styles.doorFrame}>
        <div className={styles.doorFrameInner} />

        {/* 4 Corner Indian Paisley / Floral Filigrees */}
        <CornerPaisley className={`${styles.cornerOrnament} ${styles.cornerTL}`} />
        <CornerPaisley className={`${styles.cornerOrnament} ${styles.cornerTR}`} />
        <CornerPaisley className={`${styles.cornerOrnament} ${styles.cornerBL}`} />
        <CornerPaisley className={`${styles.cornerOrnament} ${styles.cornerBR}`} />

        {/* Top Rajputana / Mughal Scalloped Arch */}
        <RoyalMehrabArch idSuffix={side} />

        {/* Upper Carved Panel with 12-Petal Lotus Mandala */}
        <div className={styles.carvedPanel}>
          <div className={styles.carvedPanelInner} />
          <LotusMandala />
        </div>

        {/* Lower Carved Panel with 8-Pointed Indian Star / Chakra */}
        <div className={styles.carvedPanel}>
          <div className={styles.carvedPanelInner} />
          <ChakraGeometric />
        </div>
      </div>

      {/* Traditional Brass Door Knocker (Kadi) */}
      <BrassKnocker />

      {/* Decorative Brass Studs along the meeting seam */}
      <div className={styles.studColumn}>
        {Array.from({ length: STUD_COUNT }).map((_, i) => (
          <span key={i} className={styles.stud} />
        ))}
      </div>
    </div>
  );
}

export default function Preloader() {
  const pathname = usePathname();
  const [shouldShow] = useState(() => pathname === "/");
  const [opening, setOpening] = useState(false);
  const [visible, setVisible] = useState(true);

  const triggerOpen = useCallback(() => {
    setOpening(true);
  }, []);

  useEffect(() => {
    if (!shouldShow) return;

    // Brief royal welcome beat, then part the palace gates to reveal the hero section
    const openTimer = setTimeout(() => {
      setOpening(true);
    }, 750);

    // Failsafe unmount
    const failsafeTimer = setTimeout(() => {
      setOpening(true);
      setVisible(false);
    }, 4800);

    return () => {
      clearTimeout(openTimer);
      clearTimeout(failsafeTimer);
    };
  }, [shouldShow]);

  useEffect(() => {
    if (!opening) return;

    // Unmount after the 2.8s heavy inward hinge-swing transition completes
    const unmountTimer = setTimeout(() => {
      setVisible(false);
    }, 2900);

    return () => clearTimeout(unmountTimer);
  }, [opening]);

  if (!shouldShow || !visible) return null;

  return (
    <div
      id="preloader"
      className={`${styles.gateOverlay} ${opening ? styles.opening : ""}`}
      role="presentation"
      aria-hidden="true"
    >
      {/* Left & Right Traditional Indian Palace Doors */}
      <PalaceDoorPanel side="left" />
      <PalaceDoorPanel side="right" />

      {/* Golden light along the center seam */}
      <div className={styles.seamGlow} />

      {/* Center Royal Crest & Logo */}
      <div className={styles.crestContainer}>
        <div className={styles.crestMedallion}>
          <div className={styles.crestRing} />
          <img
            src="/Photos/index/logo.png"
            alt="Hotel Devang"
            className={styles.crestLogo}
          />
        </div>
        <span className={styles.crestTitle}>Welcome to Hotel Devang</span>
      </div>

      {/* Optional instant skip */}
      <button
        type="button"
        onClick={triggerOpen}
        className={styles.skipButton}
        aria-label="Enter Website"
      >
        Enter →
      </button>
    </div>
  );
}
