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
      data-aisle={aisle.id}
      aria-labelledby={`aisle-title-${aisle.id}`}
    >
      <div className="aisle-card-media" aria-hidden="true">
        <Image
          src={aisle.image}
          alt={aisle.imageAlt}
          fill
          priority={index === 0}
          sizes="50vw"
          style={
            aisle.imagePosition
              ? { objectPosition: aisle.imagePosition }
              : undefined
          }
        />
      </div>
      <span className="aisle-card-scrim" aria-hidden="true" />
      <span className="aisle-card-aura" aria-hidden="true" />
      <span className="aisle-card-sheen" aria-hidden="true" />

      <div className="aisle-card-content">
        <h3
          id={`aisle-title-${aisle.id}`}
          className="aisle-title aisle-swoosh"
        >
          {aisle.title}
        </h3>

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
  useEffect(() => {
    const section = document.querySelector<HTMLElement>(".shop-overview-page");
    const header = document.querySelector<HTMLElement>(".site-header");
    if (!section || !header) return;

    const sync = () => {
      section.style.setProperty("--shop-header-h", `${header.offsetHeight}px`);
    };

    sync();

    const observer =
      typeof ResizeObserver === "undefined" ? null : new ResizeObserver(sync);
    observer?.observe(header);
    window.addEventListener("resize", sync);

    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", sync);
    };
  }, []);

  return (
    <section
      className="section shop shop-page shop-aisles-page shop-overview-page"
      id="shop"
    >
      <div className="aisle-stack aisle-stack-overview">
        {shopAisles.map((aisle, index) => (
          <AisleShowcaseCard key={aisle.id} aisle={aisle} index={index} />
        ))}
      </div>
    </section>
  );
}
