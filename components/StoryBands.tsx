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
  const contentRef = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = contentRef.current;
    if (!node) return;

    if (typeof IntersectionObserver === "undefined") {
      const frame = window.requestAnimationFrame(() => setIsVisible(true));
      return () => window.cancelAnimationFrame(frame);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          // The text sits inside the full-bleed image, so it can only be 40%
          // visible after more than 40% of that image is on screen. Waiting on
          // the text itself makes sure the slide-in actually plays in view on
          // phones, where the band is too short for the whole animation to be
          // seen when the image alone crosses 40%.
          if (entry.intersectionRatio >= 0.4) {
            setIsVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      {
        threshold: 0.4,
      },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const bandStyle = item.mobilePosition
    ? ({ "--band-pos-mobile": item.mobilePosition } as CSSProperties)
    : undefined;

  return (
    <section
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
