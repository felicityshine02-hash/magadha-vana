"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "@/components/Icons";
import { slides } from "@/lib/content";

const CLONE_COUNT = 3;

export function HeroCarousel() {
  const count = slides.length;
  // Clone 3 slides on each end so 2 waiting slides on the left and 2 on the right
  // remain populated both at rest and mid-transition across circular wraps.
  const trackSlides = useMemo(
    () => [
      ...slides.slice(-CLONE_COUNT),
      ...slides,
      ...slides.slice(0, CLONE_COUNT),
    ],
    [],
  );

  const [trackIndex, setTrackIndex] = useState(CLONE_COUNT);
  const [instant, setInstant] = useState(false);
  const [canAnimate, setCanAnimate] = useState(false);
  const swipeStart = useRef<{ x: number; y: number } | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const wrapRef = useRef<HTMLDivElement | null>(null);

  const activeIndex =
    (((trackIndex - CLONE_COUNT) % count) + count) % count;

  // Scroll-linked parallax for the carousel. The progress value is written
  // straight to CSS so scrolling never triggers a React re-render.
  useEffect(() => {
    const node = wrapRef.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    let lastProgress = -1;

    const isFullscreenHero = () =>
      window.innerWidth <= 820 && window.innerHeight >= 560;

    const measure = () => {
      frame = 0;
      // The mobile hero fills the viewport and uses no scroll parallax.
      if (isFullscreenHero()) {
        if (lastProgress !== 0) {
          lastProgress = 0;
          node.style.setProperty("--hero-progress", "0");
        }
        return;
      }
      const travel = Math.max(1, node.offsetTop + node.offsetHeight);
      const progress = Math.min(1, Math.max(0, window.scrollY / travel));

      if (Math.abs(progress - lastProgress) < 0.002) return;
      lastProgress = progress;
      node.style.setProperty("--hero-progress", progress.toFixed(4));
    };

    const schedule = () => {
      if (isFullscreenHero()) return;
      if (frame) return;
      frame = window.requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);

    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  // Keep the mobile hero content clear of the overlaid site header.
  useEffect(() => {
    const node = wrapRef.current;
    if (!node) return;

    const header = document.querySelector<HTMLElement>(".site-header");
    if (!header) return;

    const update = () => {
      node.style.setProperty("--nav-h", `${header.offsetHeight}px`);
    };

    update();
    const observer =
      typeof ResizeObserver !== "undefined" ? new ResizeObserver(update) : null;
    observer?.observe(header);
    window.addEventListener("resize", update);

    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", update);
    };
  }, []);

  // Re-enable CSS transition on the frame after an instant wrap snap.
  useEffect(() => {
    if (!instant) return;
    let frame2 = 0;
    const frame1 = window.requestAnimationFrame(() => {
      frame2 = window.requestAnimationFrame(() => {
        setInstant(false);
      });
    });
    return () => {
      window.cancelAnimationFrame(frame1);
      if (frame2) window.cancelAnimationFrame(frame2);
    };
  }, [instant]);

  const step = useCallback(
    (delta: number) => {
      setCanAnimate(true);
      setInstant(false);
      setTrackIndex((current) => {
        const next = current + delta;
        if (next < 1 || next >= trackSlides.length - 1) {
          const currentReal =
            (((current - CLONE_COUNT) % count) + count) % count;
          return CLONE_COUNT + ((currentReal + delta + count) % count);
        }
        return next;
      });
    },
    [count, trackSlides.length],
  );

  const goTo = useCallback(
    (targetReal: number) => {
      const normalized = ((targetReal % count) + count) % count;
      if (normalized === activeIndex) return;
      setCanAnimate(true);
      setInstant(false);
      setTrackIndex(CLONE_COUNT + normalized);
    },
    [activeIndex, count],
  );

  const goToTrack = useCallback(
    (targetTrack: number) => {
      if (targetTrack === trackIndex) return;
      const clamped = Math.max(1, Math.min(trackSlides.length - 2, targetTrack));
      setCanAnimate(true);
      setInstant(false);
      setTrackIndex(clamped);
    },
    [trackIndex, trackSlides.length],
  );

  const snapIfCloned = useCallback(() => {
    if (trackIndex < CLONE_COUNT || trackIndex >= CLONE_COUNT + count) {
      setCanAnimate(false);
      setInstant(true);
      setTrackIndex(CLONE_COUNT + activeIndex);
    }
  }, [trackIndex, count, activeIndex]);

  const slide = slides[activeIndex];

  const onPointerDown = (event: React.PointerEvent<HTMLElement>) => {
    swipeStart.current = { x: event.clientX, y: event.clientY };
  };

  const onPointerUp = (event: React.PointerEvent<HTMLElement>) => {
    if (!swipeStart.current) return;
    const dx = event.clientX - swipeStart.current.x;
    const dy = event.clientY - swipeStart.current.y;
    swipeStart.current = null;
    if (Math.abs(dx) < 56 || Math.abs(dx) < Math.abs(dy)) return;
    step(dx < 0 ? 1 : -1);
  };

  const onKeyDown = (event: React.KeyboardEvent<HTMLElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      step(-1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      step(1);
    }
  };

  return (
    <div ref={wrapRef} className="hero-wrap">
      <section
        className="hero"
        aria-roledescription="carousel"
        aria-label="Highlights from Magadha Vana"
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={() => {
          swipeStart.current = null;
        }}
        onKeyDown={onKeyDown}
      >
        <div
          ref={trackRef}
          className={`hero-track ${instant ? "is-instant" : ""}`}
          style={{
            transform: `translate3d(calc(50% - var(--main-w) / 2 - ${trackIndex} * (var(--side-w) + var(--slide-gap))), 0, 0)`,
          }}
          onTransitionEnd={(event) => {
            if (
              event.target === trackRef.current &&
              event.propertyName === "transform"
            ) {
              snapIfCloned();
            }
          }}
        >
          {trackSlides.map((item, tIndex) => {
            const distance = Math.abs(tIndex - trackIndex);
            const isActive = distance === 0;
            const isNear = distance === 1;
            const isFar = distance === 2;
            const isPrimaryHero = tIndex === CLONE_COUNT;
            const Heading = isPrimaryHero ? "h1" : "h2";

            const slideStateClass = [
              "hero-slide",
              isActive
                ? "is-active"
                : isNear
                  ? "is-side is-near"
                  : isFar
                    ? "is-side is-far"
                    : "is-side is-hidden",
              isActive && canAnimate ? "is-entering" : "",
            ]
              .filter(Boolean)
              .join(" ");

            return (
              <article
                key={`${item.id}-${tIndex}`}
                className={slideStateClass}
                aria-hidden={!isActive}
                onClick={() => {
                  if (!isActive) {
                    goToTrack(tIndex);
                  }
                }}
              >
                <div className="hero-media">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    priority={distance <= 2}
                    sizes="(max-width: 720px) 70vw, (max-width: 1180px) 60vw, 700px"
                  />
                </div>

                <div className="hero-inner">
                  <div className="hero-copy">
                    <Heading className="hero-title">
                      {item.title}
                      <br />
                      <em>{item.emphasis}</em>
                    </Heading>
                    <p className="hero-text">{item.description}</p>
                    <div className="hero-actions">
                      <a
                        className="btn btn-primary"
                        href={item.primary.href}
                        tabIndex={isActive ? undefined : -1}
                      >
                        {item.primary.label}
                        <ArrowRight width={16} height={16} />
                      </a>
                      {item.secondary ? (
                        <a
                          className="btn btn-ghost"
                          href={item.secondary.href}
                          tabIndex={isActive ? undefined : -1}
                        >
                          {item.secondary.label}
                        </a>
                      ) : null}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <div className="wrap hero-bar">
        <div className="hero-dots" role="tablist" aria-label="Choose a slide">
          {slides.map((item, itemIndex) => {
            const isActive = itemIndex === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`hero-dot ${isActive ? "is-active" : ""}`}
                aria-label={`Slide ${itemIndex + 1} of ${count}: ${item.label}`}
                onClick={() => goTo(itemIndex)}
              />
            );
          })}
        </div>

        <p className="hero-live sr-only" aria-live="polite">
          Slide {activeIndex + 1} of {count}: {slide.label} — {slide.title}{" "}
          {slide.emphasis}
        </p>

        <div className="hero-tools">
          <span className="hero-count" aria-hidden="true">
            {String(activeIndex + 1).padStart(2, "0")}
            <i>/</i>
            {String(count).padStart(2, "0")}
          </span>
          <button
            type="button"
            className="circle-btn"
            aria-label="Previous slide"
            onClick={() => step(-1)}
          >
            <ArrowLeft width={16} height={16} />
          </button>
          <button
            type="button"
            className="circle-btn"
            aria-label="Next slide"
            onClick={() => step(1)}
          >
            <ArrowRight width={16} height={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
