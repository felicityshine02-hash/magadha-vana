"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "@/components/Icons";
import { shopAisles, type ShopAisle } from "@/lib/content";

function AisleShowcaseCard({
  aisle,
  index,
}: {
  aisle: ShopAisle;
  index: number;
}) {
  const cardRef = useRef<HTMLAnchorElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  const direction = index % 2 === 0 ? "right" : "left";
  const stepLabel = String(index + 1).padStart(2, "0");

  useEffect(() => {
    const node = cardRef.current;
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
        threshold: 0.14,
        rootMargin: "0px 0px -20px 0px",
      },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <Link
      ref={cardRef}
      href={`/shop/${aisle.id}`}
      className={`aisle-card is-from-${direction} ${isVisible ? "is-visible" : ""}`}
      aria-labelledby={`aisle-title-${aisle.id}`}
    >
      <div className="aisle-card-media" aria-hidden="true">
        <Image
          src={aisle.image}
          alt={aisle.imageAlt}
          fill
          priority={index === 0}
          sizes="(max-width: 960px) 100vw, 960px"
          style={
            aisle.imagePosition
              ? { objectPosition: aisle.imagePosition }
              : undefined
          }
        />
      </div>
      <span className="aisle-card-scrim" aria-hidden="true" />
      <span className="aisle-card-sheen" aria-hidden="true" />
      <span className="aisle-card-rim" aria-hidden="true" />

      <div className="aisle-card-content">
        <span className="aisle-index aisle-swoosh">
          {stepLabel} · {aisle.items.length} farm goods
        </span>

        <div className="aisle-oval aisle-swoosh">
          <h3 id={`aisle-title-${aisle.id}`} className="aisle-title">
            {aisle.title}
          </h3>
        </div>

        <p className="aisle-subtitle aisle-swoosh">{aisle.subtitle}</p>

        <span className="aisle-cta aisle-swoosh">
          Explore {aisle.title}
          <ArrowRight width={14} height={14} />
        </span>
      </div>
    </Link>
  );
}

export function ShopCatalog() {
  return (
    <section className="section shop shop-page shop-aisles-page" id="shop">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow shop-hero-anim shop-hero-eyebrow">
            Shop · Choose a section
          </p>
          <div className="shop-headline">
            <h2 className="display shop-hero-anim shop-hero-title">
              Explore by <em>harvest type.</em>
            </h2>
            <p className="lede shop-hero-anim shop-hero-lede">
              Pick a section to browse farm-grown spices, stone-milled powders,
              or Magadha Vana&apos;s signature cacao and wild forest honey.
            </p>
          </div>
        </div>

        <div className="aisle-stack aisle-stack-overview">
          {shopAisles.map((aisle, index) => (
            <AisleShowcaseCard key={aisle.id} aisle={aisle} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
