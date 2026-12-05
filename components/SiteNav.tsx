"use client";

import { Fragment, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Bag } from "@/components/Icons";
import {
  activePalettes,
  navTabs,
  shopRoute,
  type NavTab,
  type ThemeId,
} from "@/lib/content";

type SiteNavProps = {
  theme: ThemeId;
  cartCount: number;
  page?: "landing" | "shop";
};

export function SiteNav({ theme, cartCount, page = "landing" }: SiteNavProps) {
  const isShopPage = page === "shop";
  const [active, setActive] = useState<NavTab | "">(isShopPage ? "shop" : "");
  const homeRoute =
    activePalettes.find((palette) => palette.id === theme)?.route ??
    activePalettes[0]?.route ??
    "/";

  const sectionHref = (id: NavTab) => (isShopPage ? `/#${id}` : `#${id}`);

  useEffect(() => {
    if (isShopPage) return;

    const ids: NavTab[] = ["farmstay", "birds", "story"];
    let frame = 0;

    const update = () => {
      frame = 0;
      let current: NavTab | "" = "";
      for (const id of ids) {
        const element = document.getElementById(id);
        if (!element) continue;
        const rect = element.getBoundingClientRect();
        if (rect.top <= 170 && rect.bottom > 170) {
          current = id;
          break;
        }
      }
      setActive(current);
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [isShopPage]);

  return (
    <>
      <header className="site-header">
        <div className="wrap nav">
          <Link href={homeRoute} className="brand" aria-label="Magadha Vana home">
            <span className="brand-mark">
              <Image src="/images/logo.png" alt="" width={46} height={46} priority />
            </span>
            <span className="brand-text">
              <span className="brand-name">magadha vana</span>
              <span className="brand-sub">a bio diversity farm</span>
            </span>
          </Link>

          <nav className="tabs" aria-label="Primary">
            {navTabs.map((tab, index) => {
              const isShopTab = tab.id === "shop";
              const isActive = isShopTab ? isShopPage : active === tab.id;

              return (
                <Fragment key={tab.id}>
                  {isShopTab ? (
                    <Link
                      href={shopRoute}
                      className={`tab ${isActive ? "is-active" : ""}`}
                      aria-current={isActive ? "page" : undefined}
                    >
                      {tab.label}
                    </Link>
                  ) : (
                    <a
                      href={sectionHref(tab.id)}
                      className={`tab ${isActive ? "is-active" : ""}`}
                      aria-current={isActive ? "true" : undefined}
                      onClick={() => {
                        setActive(tab.id);
                      }}
                    >
                      {tab.label}
                    </a>
                  )}
                  {index === 0 ? (
                    <Link href="/fonts" className="tab tab-fonts">
                      Fonts
                    </Link>
                  ) : null}
                </Fragment>
              );
            })}
          </nav>

          <div className="nav-tools">
            <Link
              href={`${shopRoute}#shop`}
              className="bag-btn"
              aria-label={`Basket, ${cartCount} ${cartCount === 1 ? "item" : "items"}`}
            >
              <Bag width={18} height={18} />
              <span className="bag-label">Basket</span>
              {cartCount > 0 ? (
                <span className="bag-count" aria-hidden="true">
                  {cartCount}
                </span>
              ) : null}
            </Link>
          </div>
        </div>
      </header>
    </>
  );
}
