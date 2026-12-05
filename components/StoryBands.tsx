"use client";

import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight } from "@/components/Icons";
import { storySections, type StorySectionItem } from "@/lib/content";

function BandAction({
  label,
  href,
  variant,
}: {
  label: string;
  href: string;
  variant: "primary" | "ghost";
}) {
  const isExternal = href.startsWith("http");
  const isRoute = href.startsWith("/");
  const className = `btn btn-${variant}`;
  const icon =
    variant === "primary" ? (
      isExternal ? (
        <ArrowUpRight width={16} height={16} />
      ) : (
        <ArrowRight width={16} height={16} />
      )
    ) : null;

  if (isExternal) {
    return (
      <a
        className={className}
        href={href}
        target="_blank"
        rel="noreferrer noopener"
      >
        {label}
        {icon}
      </a>
    );
  }

  if (isRoute) {
    return (
      <Link className={className} href={href}>
        {label}
        {icon}
      </Link>
    );
  }

  return (
    <a className={className} href={href}>
      {label}
      {icon}
    </a>
  );
}

function StoryBand({ item }: { item: StorySectionItem }) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    if (typeof IntersectionObserver === "undefined") {
      const frame = window.requestAnimationFrame(() => setIsVisible(true));
      return () => window.cancelAnimationFrame(frame);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      {
        threshold: 0.08,
        rootMargin: "0px",
      },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    const content = contentRef.current;
    if (!section || !content) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      content.style.setProperty("--band-progress", "1");
      return;
    }

    let frame = 0;
    let lastProgress = -1;

    const measure = () => {
      frame = 0;
      const rect = section.getBoundingClientRect();
      const viewport = window.innerHeight || 1;
      // Hold until 30% of the image height has entered the viewport, then
      // reveal the copy slowly as the band continues rising into place.
      const start = viewport - rect.height * 0.3;
      const end = -viewport * 0.15;
      const progress = Math.min(
        1,
        Math.max(0, (start - rect.top) / (start - end)),
      );

      if (Math.abs(progress - lastProgress) < 0.001) return;
      lastProgress = progress;
      content.style.setProperty("--band-progress", progress.toFixed(4));
    };

    const schedule = () => {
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

  const bandStyle = item.mobilePosition
    ? ({ "--band-pos-mobile": item.mobilePosition } as CSSProperties)
    : undefined;

  return (
    <section
      ref={sectionRef}
      id={item.id}
      style={bandStyle}
      className={`story-band is-${item.align} ${isVisible ? "is-visible" : ""}`}
      aria-labelledby={`${item.id}-heading`}
    >
      <div className="story-band-media">
        <Image
          src={item.image}
          alt={item.alt}
          fill
          sizes="100vw"
          className={item.flipImage ? "is-flipped" : undefined}
        />
        <div className="story-band-scrim" aria-hidden="true" />
      </div>

      <div className="wrap story-band-wrap">
        <div ref={contentRef} className="story-band-content">
          <p className="eyebrow story-band-swoosh story-band-eyebrow">
            {item.eyebrow}
          </p>
          <h2
            id={`${item.id}-heading`}
            className="display story-band-swoosh story-band-title"
          >
            {item.title} <em>{item.emphasis}</em>
          </h2>
          <p className="story-band-copy story-band-swoosh">
            {item.description}
          </p>
          <div className="story-band-facts story-band-swoosh">
            {item.facts.map((fact) => (
              <div className="story-band-fact" key={fact.label}>
                <strong>{fact.value}</strong>
                <span>{fact.label}</span>
              </div>
            ))}
          </div>
          <div className="story-band-actions story-band-swoosh">
            <BandAction
              label={item.primary.label}
              href={item.primary.href}
              variant="primary"
            />
            <BandAction
              label={item.secondary.label}
              href={item.secondary.href}
              variant="ghost"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export function StoryBands() {
  return (
    <div className="story-bands">
      {storySections.map((item) => (
        <StoryBand key={item.id} item={item} />
      ))}
    </div>
  );
}
