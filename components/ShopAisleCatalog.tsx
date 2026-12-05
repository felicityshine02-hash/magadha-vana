"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight } from "@/components/Icons";
import { ProductCard } from "@/components/ProductCard";
import { shopAisles, type Product, type ShopAisle } from "@/lib/content";

type ShopAisleCatalogProps = {
  aisle: ShopAisle;
  onAdd: (product: Product) => void;
};

export function ShopAisleCatalog({ aisle, onAdd }: ShopAisleCatalogProps) {
  return (
    <section className="section shop shop-page shop-aisles-page" id="shop">
      <div className="wrap">
        <div className="shop-back-row shop-hero-anim">
          <Link href="/shop" className="ghost-link">
            <ArrowLeft width={14} height={14} />
            All shop sections
          </Link>
        </div>

        <div className="aisle-head aisle-head-detail">
          <div className="aisle-oval shop-hero-anim shop-hero-delay-1">
            <h1 className="aisle-title">{aisle.title}</h1>
          </div>
          <p className="aisle-subtitle shop-hero-anim shop-hero-delay-2">
            {aisle.subtitle}
          </p>
        </div>

        <div className="shop-tools shop-hero-anim shop-hero-delay-3">
          <nav className="filters shop-aisle-jumps" aria-label="Switch category">
            {shopAisles.map((entry) => (
              <Link
                key={entry.id}
                href={`/shop/${entry.id}`}
                className={`filter ${entry.id === aisle.id ? "is-active" : ""}`}
                aria-current={entry.id === aisle.id ? "page" : undefined}
              >
                {entry.title}
              </Link>
            ))}
          </nav>
          <p className="ship-note">
            Free shipping over ₹1,250 <span aria-hidden="true">·</span> Packed at the farm
          </p>
        </div>

        <div className="product-grid" data-variant={aisle.id}>
          {aisle.items.map((product, index) => (
            <ProductCard
              key={product.id}
              product={product}
              onAdd={onAdd}
              index={index}
            />
          ))}
        </div>

        <div className="shop-foot">
          <Link href="/shop" className="btn btn-ghost">
            <ArrowLeft width={15} height={15} />
            Back to all sections
          </Link>
          <a
            href="https://www.instagram.com/magadha_vana/"
            target="_blank"
            rel="noreferrer noopener"
            className="btn btn-ghost"
          >
            Get first word on new harvests
            <ArrowRight width={15} height={15} />
          </a>
        </div>
      </div>
    </section>
  );
}
