"use client";

import Image from "next/image";
import type {
  CSSProperties,
  MouseEvent as ReactMouseEvent,
  PointerEvent as ReactPointerEvent,
  TransitionEvent as ReactTransitionEvent,
} from "react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "@/components/Icons";
import { slides } from "@/lib/content";

const CLONE_COUNT = 3;
const COLLAPSE_MS = 180;
const MOVE_MS = 380;
const SETTLE_BUFFER = 100;

type Phase = "idle" | "collapsing" | "moving";

type DragState = {
  active: boolean;
  startX: number;
  dx: number;
  moved: boolean;
};

const emptyDrag: DragState = {
  active: false,
  startX: 0,
  dx: 0,
  moved: false,
};

const mod = (value: number, length: number) =>
  ((value % length) + length) % length;

const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function HeroCarousel() {
  const count = slides.length;
  const trackSlides = useMemo(
    () => [
      ...slides.slice(-CLONE_COUNT),
      ...slides,
      ...slides.slice(0, CLONE_COUNT),
    ],
    [],
  );

  const [phase, setPhase] = useState<Phase>("idle");
  const [trackIndex, setTrackIndex] = useState(CLONE_COUNT);
  const [settledTrack, setSettledTrack] = useState(CLONE_COUNT);
  const [instant, setInstant] = useState(false);
  const [dragging, setDragging] = useState(false);

  const phaseRef = useRef<Phase>("idle");
  const indexRef = useRef(CLONE_COUNT);
  const railRef = useRef<HTMLElement | null>(null);
  const reelRef = useRef<HTMLOListElement | null>(null);
  const phaseTimer = useRef<number | null>(null);
  const dragRef = useRef<DragState>({ ...emptyDrag });
  const suppressClick = useRef(false);

  const activeIndex = mod(trackIndex - CLONE_COUNT, count);
  const activeSlide = slides[activeIndex];
  const isIdle = phase === "idle";

  const applyPhase = useCallback((next: Phase) => {
    phaseRef.current = next;
    setPhase(next);
  }, []);

  const clearPhaseTimer = useCallback(() => {
    if (phaseTimer.current !== null) {
      window.clearTimeout(phaseTimer.current);
      phaseTimer.current = null;
    }
  }, []);

  // The move is finished: reveal the new centre card, and silently jump from a
  // cloned end back onto the matching real slide.
  const settle = useCallback(() => {
    clearPhaseTimer();

    let nextTrack = indexRef.current;
    if (nextTrack < CLONE_COUNT || nextTrack >= CLONE_COUNT + count) {
      nextTrack = CLONE_COUNT + mod(nextTrack - CLONE_COUNT, count);
      indexRef.current = nextTrack;
      setInstant(true);
      setTrackIndex(nextTrack);
    }

    setSettledTrack(nextTrack);
    applyPhase("idle");
  }, [applyPhase, clearPhaseTimer, count]);

  const navigateTo = useCallback(
    (targetTrack: number) => {
      if (phaseRef.current !== "idle") return;
      if (targetTrack === indexRef.current) return;
      if (targetTrack < 0 || targetTrack >= trackSlides.length) return;

      clearPhaseTimer();
      applyPhase("collapsing");

      const collapseDelay = prefersReducedMotion() ? 0 : COLLAPSE_MS;

      // 1. The current slide drops back into the carousel first.
      phaseTimer.current = window.setTimeout(() => {
        applyPhase("moving");

        // 2. Then the reel slides to the next card.
        indexRef.current = targetTrack;
        setTrackIndex(targetTrack);

        // 3. Once parked, it is safe to pop the new centre card out.
        phaseTimer.current = window.setTimeout(
          settle,
          prefersReducedMotion() ? 40 : MOVE_MS + SETTLE_BUFFER,
        );
      }, collapseDelay);
    },
    [applyPhase, clearPhaseTimer, settle, trackSlides.length],
  );

  const step = useCallback(
    (delta: number) => {
      if (phaseRef.current !== "idle") return;
      navigateTo(indexRef.current + delta);
    },
    [navigateTo],
  );

  const showTrack = useCallback(
    (targetTrack: number) => {
      if (phaseRef.current !== "idle") return;
      navigateTo(targetTrack);
    },
    [navigateTo],
  );

  // Give the reel its transition back after an instant clone jump.
  useEffect(() => {
    if (!instant) return;

    let secondFrame = 0;
    const firstFrame = window.requestAnimationFrame(() => {
      secondFrame = window.requestAnimationFrame(() => setInstant(false));
    });

    return () => {
      window.cancelAnimationFrame(firstFrame);
      if (secondFrame) window.cancelAnimationFrame(secondFrame);
    };
  }, [instant]);

  useEffect(() => {
    return clearPhaseTimer;
  }, [clearPhaseTimer]);

  const onPointerDown = (event: ReactPointerEvent<HTMLElement>) => {
    if (phaseRef.current !== "idle") return;
    if (event.pointerType === "mouse" && event.button !== 0) return;

    const target = event.target as HTMLElement;
    if (target.closest("a")) return;

    dragRef.current = {
      active: true,
      startX: event.clientX,
      dx: 0,
      moved: false,
    };
    setDragging(true);
  };

  const onPointerMove = (event: ReactPointerEvent<HTMLElement>) => {
    const drag = dragRef.current;
    if (!drag.active) return;

    drag.dx = event.clientX - drag.startX;
    if (Math.abs(drag.dx) > 7 && !drag.moved) {
      drag.moved = true;
      event.currentTarget.setPointerCapture(event.pointerId);
    }
    reelRef.current?.style.setProperty("--hero-drag", `${drag.dx}px`);
  };

  const finishDrag = useCallback(
    (event: ReactPointerEvent<HTMLElement>, allowStep: boolean) => {
      const drag = dragRef.current;
      if (!drag.active) return;

      drag.active = false;
      setDragging(false);
      reelRef.current?.style.setProperty("--hero-drag", "0px");

      if (event.currentTarget.hasPointerCapture?.(event.pointerId)) {
        event.currentTarget.releasePointerCapture(event.pointerId);
      }

      if (!allowStep || !drag.moved) return;

      suppressClick.current = true;
      window.setTimeout(() => {
        suppressClick.current = false;
      }, 0);

      const threshold = Math.min(
        92,
        Math.max(38, (railRef.current?.clientWidth ?? 1000) * 0.045),
      );

      if (drag.dx <= -threshold) step(1);
      else if (drag.dx >= threshold) step(-1);
    },
    [step],
  );

  const onClickCapture = (event: ReactMouseEvent<HTMLElement>) => {
    if (!suppressClick.current) return;
    suppressClick.current = false;
    event.preventDefault();
    event.stopPropagation();
  };

  const onTransitionEnd = (event: ReactTransitionEvent<HTMLOListElement>) => {
    if (event.target !== reelRef.current || event.propertyName !== "transform") {
      return;
    }
    if (phaseRef.current === "moving") settle();
  };

  return (
    <div className="hero-showcase">
      <h1 className="sr-only">
        Magadha Vana — a food forest, not a factory
      </h1>

      <svg className="hero-shape-defs" aria-hidden="true" focusable="false">
        <defs>
          <clipPath id="hero-shape-left" clipPathUnits="objectBoundingBox">
            <path d="M0,0.006 C0.35,0.012 0.7,0.035 1,0.045 L1,0.955 C0.7,0.965 0.35,0.988 0,0.994 Z" />
          </clipPath>
          <clipPath id="hero-shape-center" clipPathUnits="objectBoundingBox">
            <path d="M0,0.045 C0.35,0.06 0.65,0.06 1,0.045 L1,0.955 C0.65,0.94 0.35,0.94 0,0.955 Z" />
          </clipPath>
          <clipPath id="hero-shape-main" clipPathUnits="objectBoundingBox">
            <path d="M0,0.012 C0.35,0.03 0.65,0.03 1,0.012 L1,0.988 C0.65,0.97 0.35,0.97 0,0.988 Z" />
          </clipPath>
          <clipPath id="hero-shape-right" clipPathUnits="objectBoundingBox">
            <path d="M0,0.045 C0.3,0.035 0.65,0.012 1,0.006 L1,0.994 C0.65,0.988 0.3,0.965 0,0.955 Z" />
          </clipPath>
        </defs>
      </svg>

      <div className="hero-deck">
        <section
          ref={railRef}
          className={`hero-rail ${dragging ? "is-dragging" : ""}`}
          aria-roledescription="carousel"
          aria-label="Highlights from Magadha Vana"
          aria-busy={!isIdle}
          onClickCapture={onClickCapture}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={(event) => finishDrag(event, true)}
          onPointerCancel={(event) => finishDrag(event, false)}
        >
          <ol
            ref={reelRef}
            className={`hero-reel ${instant ? "is-instant" : ""} ${
              dragging ? "is-dragging" : ""
            } ${isIdle ? "" : "is-moving"}`}
            style={{ "--hero-index": trackIndex } as CSSProperties}
            onTransitionEnd={onTransitionEnd}
          >
            {trackSlides.map((item, itemTrack) => {
              const realIndex = mod(itemTrack - CLONE_COUNT, count);
              const isClone =
                itemTrack < CLONE_COUNT ||
                itemTrack >= CLONE_COUNT + count;
              const offset = itemTrack - trackIndex;
              const distance = Math.abs(offset);
              const isPopped = isIdle && itemTrack === settledTrack;
              const isFar = distance >= 2;
              const shape =
                offset < 0
                  ? "is-shape-left"
                  : offset > 0
                    ? "is-shape-right"
                    : "is-shape-center";

              const className = [
                "hero-card",
                shape,
                isPopped ? "is-popped" : "",
                isFar ? "is-far" : "",
              ]
                .filter(Boolean)
                .join(" ");

              return (
                <li
                  key={`${item.id}-${itemTrack}`}
                  className={`hero-reel-item ${isPopped ? "is-popped" : ""}`}
                  aria-hidden={isClone || undefined}
                >
                  <article
                    className={className}
                    aria-roledescription="slide"
                    aria-label={`Slide ${realIndex + 1} of ${count}: ${item.label}`}
                  >
                    <div className="hero-card-media">
                      <Image
                        src={item.image}
                        alt={item.alt}
                        fill
                        loading={isClone ? "lazy" : "eager"}
                        sizes="(max-width: 767px) 86vw, 33vw"
                      />
                    </div>

                    <div className="hero-card-scrim" aria-hidden="true" />

                    <div
                      className="hero-card-body"
                      aria-hidden={isFar || undefined}
                    >
                      <div className="hero-card-copy">
                        <span className="hero-card-tag">{item.tag}</span>
                        <h2 className="hero-card-title">
                          {item.title}
                          <br />
                          <em>{item.emphasis}</em>
                        </h2>
                        <p className="hero-card-text">{item.description}</p>
                        <div
                          className="hero-card-actions"
                          aria-hidden={!isPopped}
                        >
                          <a
                            className="btn btn-primary"
                            href={item.primary.href}
                            tabIndex={isPopped ? undefined : -1}
                          >
                            {item.primary.label}
                            <ArrowRight width={14} height={14} />
                          </a>
                          {item.secondary ? (
                            <a
                              className="btn btn-ghost"
                              href={item.secondary.href}
                              tabIndex={isPopped ? undefined : -1}
                              target={
                                item.secondary.href.startsWith("http")
                                  ? "_blank"
                                  : undefined
                              }
                              rel={
                                item.secondary.href.startsWith("http")
                                  ? "noreferrer noopener"
                                  : undefined
                              }
                            >
                              {item.secondary.label}
                            </a>
                          ) : null}
                        </div>
                      </div>
                    </div>

                    {!isPopped ? (
                      <button
                        type="button"
                        className="hero-card-hit"
                        tabIndex={isClone || isFar || !isIdle ? -1 : undefined}
                        disabled={!isIdle}
                        aria-label={`Show slide ${realIndex + 1}: ${item.label}`}
                        onClick={() => showTrack(itemTrack)}
                      />
                    ) : null}
                  </article>
                </li>
              );
            })}
          </ol>
        </section>

        <div className="hero-nav">
          <button
            type="button"
            className="hero-nav-btn"
            aria-label="Previous slide"
            onClick={() => step(-1)}
            disabled={!isIdle}
          >
            <ArrowLeft width={20} height={20} />
          </button>
          <button
            type="button"
            className="hero-nav-btn"
            aria-label="Next slide"
            onClick={() => step(1)}
            disabled={!isIdle}
          >
            <ArrowRight width={20} height={20} />
          </button>
        </div>
      </div>

      <p className="sr-only" aria-live="polite">
        Slide {activeIndex + 1} of {count}: {activeSlide.label} —{" "}
        {activeSlide.title} {activeSlide.emphasis}
      </p>
    </div>
  );
}
