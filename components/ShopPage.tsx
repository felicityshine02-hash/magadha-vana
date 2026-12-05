"use client";

import { useEffect, useRef, useState } from "react";
import { CheckIcon } from "@/components/Icons";
import { ShopAisleCatalog } from "@/components/ShopAisleCatalog";
import { ShopCatalog } from "@/components/ShopCatalog";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteNav } from "@/components/SiteNav";
import {
  shopAisles,
  type Product,
  type ShopAisle,
  type ThemeId,
} from "@/lib/content";

type ShopPageProps = {
  theme: ThemeId;
  aisleId?: ShopAisle["id"];
};

export function ShopPage({ theme, aisleId }: ShopPageProps) {
  const [cartCount, setCartCount] = useState(0);
  const [toast, setToast] = useState("");
  const [toastKey, setToastKey] = useState(0);
  const toastTimer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (toastTimer.current) window.clearTimeout(toastTimer.current);
    };
  }, []);

  const addToBasket = (product: Product) => {
    const nextCount = cartCount + 1;
    setCartCount(nextCount);
    setToast(`${product.name} (${product.weight}) added · ${nextCount} in your basket`);
    setToastKey((key) => key + 1);
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(""), 3000);
  };

  const selectedAisle = aisleId
    ? shopAisles.find((item) => item.id === aisleId)
    : undefined;

  return (
    <div className={`site theme-${theme}`} data-theme={theme}>
      <div className="site-bg" aria-hidden="true" />
      <div className="site-pattern" aria-hidden="true" />

      <a className="skip-link" href="#shop">
        Skip to products
      </a>

      <SiteNav theme={theme} cartCount={cartCount} page="shop" />

      <main id="main" tabIndex={-1}>
        {selectedAisle ? (
          <ShopAisleCatalog
            key={selectedAisle.id}
            aisle={selectedAisle}
            onAdd={addToBasket}
          />
        ) : (
          <ShopCatalog />
        )}
      </main>

      <SiteFooter theme={theme} page="shop" />

      <div
        key={toastKey}
        className={`toast ${toast ? "is-visible" : ""}`}
        role="status"
        aria-live="polite"
      >
        {toast ? (
          <>
            <CheckIcon width={16} height={16} />
            {toast}
          </>
        ) : null}
      </div>
    </div>
  );
}
