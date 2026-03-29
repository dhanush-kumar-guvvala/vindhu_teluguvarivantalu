"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import SpecialOfferCard from "./SpecialOfferCard";

const SWIPE_THRESHOLD = 56;

/**
 * Stacked deck: top card is draggable. Swipe right → next offer, swipe left → previous.
 * Data from menu.json `specialOffers` only.
 */
export default function SpecialOffersDeck({ specialOffers }) {
  const n = specialOffers?.length ?? 0;
  const [index, setIndex] = useState(0);
  const [dragX, setDragX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const draggingRef = useRef(false);
  const startX = useRef(0);
  const regionRef = useRef(null);

  const goNext = useCallback(() => {
    setIndex((i) => (i + 1) % n);
  }, [n]);

  const goPrev = useCallback(() => {
    setIndex((i) => (i - 1 + n) % n);
  }, [n]);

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
      if (e.key === "ArrowRight") {
        e.preventDefault();
        goNext();
      }
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        goPrev();
      }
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
        className="relative mx-auto h-[min(78vh,520px)] w-full max-w-[280px] touch-none select-none outline-none focus-visible:ring-2 focus-visible:ring-[#8b1538] focus-visible:ring-offset-2"
        style={{ touchAction: "none" }}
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
              className="absolute top-8 w-[min(100%,280px)] will-change-transform"
              style={{
                left: "50%",
                zIndex: 30 - depthFromFront * 10,
                pointerEvents: isFront ? "auto" : "none",
                transform: `translateX(calc(-50% + ${translateX}px)) translateY(${yOffset}px) scale(${scale})`,
                transition:
                  isDragging && isFront ? "none" : "transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)",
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

      <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={goPrev}
            className="rsvp-btn min-h-[48px] min-w-[48px] border-[#8b1538] bg-[#faf8f3] px-4 text-[#8b1538] hover:bg-[#f5e6ea]"
            aria-label="Previous special offer"
          >
            ←
          </button>
          <button
            type="button"
            onClick={goNext}
            className="rsvp-btn min-h-[48px] min-w-[48px] border-[#8b1538] bg-[#faf8f3] px-4 text-[#8b1538] hover:bg-[#f5e6ea]"
            aria-label="Next special offer"
          >
            →
          </button>
        </div>
        <p className="text-sm text-[#6b6b6b]" aria-live="polite">
          <span className="text-[#2d2d2d]">
            {index + 1} / {n}
          </span>
          <span className="ml-2 hidden sm:inline">· Swipe right — next · Swipe left — previous</span>
        </p>
      </div>
    </div>
  );
}
