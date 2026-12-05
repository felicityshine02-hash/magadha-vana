"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight } from "@/components/Icons";
import { ProductCard } from "@/components/ProductCard";
import { type Product, type ShopAisle } from "@/lib/content";

type ShopAisleCatalogProps = {
  aisle: ShopAisle;
  onAdd: (product: Product) => void;
};

export function ShopAisleCatalog({ aisle, onAdd }: ShopAisleCatalogProps) {
  return (
    <section
      className="section shop shop-page shop-aisles-page"
      id="shop"
      aria-labelledby="shop-aisle-title"
    >
      <div className="wrap">
        <header className="aisle-page-head">
          <h1 className="aisle-page-title" id="shop-aisle-title">
            {aisle.title}
          </h1>
        </header>

        <div className="product-list" data-variant={aisle.id}>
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
