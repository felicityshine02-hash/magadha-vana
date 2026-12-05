"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { CheckIcon, PlusIcon } from "@/components/Icons";
import type { Product } from "@/lib/content";

type ProductCardProps = {
  product: Product;
  onAdd: (product: Product) => void;
  index?: number;
};

export function ProductCard({
  product,
  onAdd,
  index = 0,
}: ProductCardProps) {
  const options =
    product.variants && product.variants.length > 0
      ? product.variants
      : [{ weight: product.weight, price: product.price, compareAt: product.compareAt }];
  const [selectedIndex, setSelectedIndex] = useState(0);
  const selected = options[selectedIndex] ?? options[0];
  const [added, setAdded] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const cardRef = useRef<HTMLElement | null>(null);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, []);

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
        threshold: 0.12,
        rootMargin: "0px 0px -12% 0px",
      },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const handleAdd = () => {
    onAdd({
      ...product,
      weight: selected.weight,
      price: selected.price,
      compareAt: selected.compareAt,
    });
    setAdded(true);
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setAdded(false), 1600);
  };

  const discount = selected.compareAt
    ? Math.round(((selected.compareAt - selected.price) / selected.compareAt) * 100)
    : 0;

  return (
    <article
      ref={cardRef}
      className={`product-card ${isVisible ? "is-visible" : ""}`}
      style={{ "--card-i": index % 4 } as CSSProperties}
    >
      <div className="product-media">
        <Image
          src={product.image}
          alt={`${product.name} by Magadha Vana`}
          fill
          sizes="(max-width: 640px) 132px, (max-width: 959px) 190px, 280px"
        />
        <span className="product-shade" aria-hidden="true" />
        {product.badge ? <span className="product-badge">{product.badge}</span> : null}
        {discount > 0 ? (
          <span className="product-save">Save {discount}%</span>
        ) : null}
      </div>

      <div className="product-body">
        <p className="product-kicker">
          {product.kicker ??
            (product.category === "cacao" ? "Cacao trail mix" : "Farm pantry")}
        </p>
        <h3>{product.name}</h3>
        <p className="product-note">{product.note}</p>

        <div className="product-foot">
          <div
            className="weight-options"
            role="group"
            aria-label={`Choose a weight for ${product.name}`}
          >
            {options.map((option, optionIndex) => (
              <button
                key={option.weight}
                type="button"
                className={`weight-option ${optionIndex === selectedIndex ? "is-active" : ""}`}
                onClick={() => setSelectedIndex(optionIndex)}
                aria-pressed={optionIndex === selectedIndex}
              >
                <span>{option.weight}</span>
                <strong>₹{option.price}</strong>
                {option.compareAt ? <s>₹{option.compareAt}</s> : null}
              </button>
            ))}
          </div>

          <button
            type="button"
            className={`add-btn ${added ? "is-added" : ""}`}
            onClick={handleAdd}
            aria-label={`Add ${product.name} (${selected.weight}) to basket`}
          >
            {added ? (
              <>
                <CheckIcon width={14} height={14} />
                Added
              </>
            ) : (
              <>
                <PlusIcon width={14} height={14} />
                Add
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
