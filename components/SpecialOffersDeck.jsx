"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import SpecialOfferCard from "./SpecialOfferCard";

const SWIPE_THRESHOLD = 56;

/**
 * Stacked deck with Indian-styled navigation controls.
 * Matches the SpecialOfferCard ornate aesthetic.
 */
export default function SpecialOffersDeck({ specialOffers }) {
  const n = specialOffers?.length ?? 0;
  const [index, setIndex] = useState(0);
  const [dragX, setDragX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const draggingRef = useRef(false);
  const startX = useRef(0);
  const regionRef = useRef(null);

  const goNext = useCallback(() => setIndex((i) => (i + 1) % n), [n]);
  const goPrev = useCallback(() => setIndex((i) => (i - 1 + n) % n), [n]);

  const onPointerDown = (e) => {
    if (n <= 1) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    draggingRef.current = true;
    setIsDragging(true);
    startX.current = e.clientX;
    setDragX(0);
  };

  const onPointerMove = (e) => {
    if (!draggingRef.current || n <= 1) return;
    setDragX(e.clientX - startX.current);
  };

  const onPointerUp = (e) => {
    if (!draggingRef.current || n <= 1) return;
    draggingRef.current = false;
    setIsDragging(false);
    const dx = e.clientX - startX.current;
    if (dx > SWIPE_THRESHOLD) goNext();
    else if (dx < -SWIPE_THRESHOLD) goPrev();
    setDragX(0);
  };

  const onPointerCancel = () => {
    draggingRef.current = false;
    setIsDragging(false);
    setDragX(0);
  };

  useEffect(() => {
    const onKey = (e) => {
      if (!regionRef.current?.contains(e.target)) return;
      if (e.key === "ArrowRight") { e.preventDefault(); goNext(); }
      if (e.key === "ArrowLeft") { e.preventDefault(); goPrev(); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [goNext, goPrev]);

  if (n === 0) return null;

  const stackDepth = Math.min(3, n);

  return (
    <div ref={regionRef} className="mx-auto w-full max-w-[min(100%,320px)]">
      <div
        tabIndex={0}
        role="region"
        aria-roledescription="carousel"
        aria-label="Special offers — swipe the top card right for next, left for previous"
        className="relative mx-auto touch-none select-none outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
        style={{
          height: "min(78vh, 520px)",
          width: "100%",
          maxWidth: "280px",
          touchAction: "none",
          "--tw-ring-color": "#8b1538",
          "--tw-ring-offset-color": "#f5f0e6",
        }}
      >
        {[...Array(stackDepth)].map((_, stackPos) => {
          const depthFromFront = stackDepth - 1 - stackPos;
          const offerIndex = (index + depthFromFront) % n;
          const offer = specialOffers[offerIndex];
          const isFront = depthFromFront === 0;
          const yOffset = depthFromFront * 14;
          const scale = 1 - depthFromFront * 0.045;
          const translateX = isFront ? dragX : 0;

          return (
            <div
              key={`${offer.cardNumber}-${offerIndex}-${depthFromFront}`}
              className="absolute top-8 will-change-transform"
              style={{
                width: "min(100%, 280px)",
                left: "50%",
                zIndex: 30 - depthFromFront * 10,
                pointerEvents: isFront ? "auto" : "none",
                transform: `translateX(calc(-50% + ${translateX}px)) translateY(${yOffset}px) scale(${scale})`,
                transition:
                  isDragging && isFront
                    ? "none"
                    : "transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)",
              }}
              onPointerDown={isFront ? onPointerDown : undefined}
              onPointerMove={isFront ? onPointerMove : undefined}
              onPointerUp={isFront ? onPointerUp : undefined}
              onPointerCancel={isFront ? onPointerCancel : undefined}
            >
              <SpecialOfferCard offer={offer} variant="deck" />
            </div>
          );
        })}
      </div>

      {/* ── Indian-styled nav controls ── */}
      <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
        <div className="flex items-center gap-3">
          {/* Prev button */}
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous special offer"
            className="relative flex items-center justify-center min-h-[48px] min-w-[48px] px-4 transition-all duration-300 hover:-translate-y-0.5"
            style={{
              background: "linear-gradient(135deg, #fffcf5, #fff8ed)",
              color: "#8b1538",
              border: "2px solid #d4af37",
              boxShadow: "0 0 0 1px #fffcf5, 0 0 0 3px rgba(212,175,55,0.4), 2px 4px 12px rgba(92,10,26,0.15)",
              borderRadius: "2px",
            }}
          >
            {/* Inner border */}
            <span
              className="pointer-events-none absolute inset-[3px]"
              style={{ border: "1px solid rgba(212,175,55,0.35)", borderRadius: "1px" }}
            />
            <span className="relative text-lg">←</span>
          </button>

          {/* Dot indicators */}
          <div className="flex gap-1.5 items-center">
            {specialOffers.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Go to offer ${i + 1}`}
                className="transition-all duration-300"
                style={{
                  width: i === index ? "20px" : "8px",
                  height: "8px",
                  borderRadius: i === index ? "4px" : "50%",
                  background: i === index
                    ? "linear-gradient(90deg, #8b1538, #d4af37)"
                    : "rgba(212,175,55,0.35)",
                  border: i === index ? "none" : "1px solid rgba(212,175,55,0.5)",
                }}
              />
            ))}
          </div>

          {/* Next button */}
          <button
            type="button"
            onClick={goNext}
            aria-label="Next special offer"
            className="relative flex items-center justify-center min-h-[48px] min-w-[48px] px-4 transition-all duration-300 hover:-translate-y-0.5"
            style={{
              background: "linear-gradient(135deg, #fffcf5, #fff8ed)",
              color: "#8b1538",
              border: "2px solid #d4af37",
              boxShadow: "0 0 0 1px #fffcf5, 0 0 0 3px rgba(212,175,55,0.4), 2px 4px 12px rgba(92,10,26,0.15)",
              borderRadius: "2px",
            }}
          >
            <span
              className="pointer-events-none absolute inset-[3px]"
              style={{ border: "1px solid rgba(212,175,55,0.35)", borderRadius: "1px" }}
            />
            <span className="relative text-lg">→</span>
          </button>
        </div>

        <p
          className="text-sm hidden sm:inline"
          style={{ color: "#6b6b6b" }}
          aria-live="polite"
        >
          <span style={{ color: "#2d2d2d", fontWeight: 600 }}>
            {index + 1} / {n}
          </span>
          <span className="ml-2 opacity-70">· Swipe to browse</span>
        </p>
      </div>
    </div>
  );
}
