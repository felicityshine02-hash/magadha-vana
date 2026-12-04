import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Instagram,
  Mail,
  MapPin,
} from "@/components/Icons";
import {
  activePalettes,
  paletteNumber,
  shopRoute,
  type ThemeId,
} from "@/lib/content";

type SiteFooterProps = {
  theme: ThemeId;
  page?: "landing" | "shop";
};

const instagramUrl = "https://www.instagram.com/magadha_vana/";

export function SiteFooter({ theme, page = "landing" }: SiteFooterProps) {
  const sectionHref = (id: string) => (page === "shop" ? `/#${id}` : `#${id}`);
  const homeRoute =
    activePalettes.find((palette) => palette.id === theme)?.route ??
    activePalettes[0]?.route ??
    "/";
  const paletteCredit = activePalettes
    .map(
      (palette) =>
        `${String(paletteNumber(palette.id)).padStart(2, "0")} ${palette.name}`,
    )
    .join(" · ");

  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link href={homeRoute} className="brand" aria-label="Magadha Vana home">
              <span className="brand-mark">
                <Image src="/images/logo.png" alt="" width={54} height={54} />
              </span>
              <span className="brand-text">
                <span className="brand-name">magadha vana</span>
                <span className="brand-sub">a bio diversity farm</span>
              </span>
            </Link>
            <p>
              A biodiversity food forest in the foothills of the Western Ghats.
              Farm-grown food, a small nature stay, and a whole lot of birdsong.
            </p>
            <p className="footer-place">
              <MapPin width={14} height={14} />
              Hebri, Udupi, Karnataka, India
            </p>
            <div className="footer-social">
              <a
                href={instagramUrl}
                target="_blank"
                rel="noreferrer noopener"
                aria-label="Magadha Vana on Instagram"
              >
                <Instagram width={17} height={17} />
                @magadha_vana
              </a>
            </div>
          </div>

          <div className="footer-col">
            <h4>Shop</h4>
            <ul>
              <li>
                <Link href={shopRoute}>Cacao trail mixes</Link>
              </li>
              <li>
                <Link href={shopRoute}>Farm pantry</Link>
              </li>
              <li>
                <Link href={shopRoute}>Forest honey</Link>
              </li>
              <li>
                <Link href={shopRoute}>All 70+ products</Link>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Visit</h4>
            <ul>
              <li>
                <a href={sectionHref("farmstay")}>Farmstay</a>
              </li>
              <li>
                <a href={sectionHref("birds")}>Bird blog</a>
              </li>
              <li>
                <a href={sectionHref("farmstay")}>Getting here</a>
              </li>
            </ul>
          </div>

          <div className="footer-col footer-contact">
            <h4>Say hello</h4>
            <ul>
              <li>
                <a
                  href={instagramUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="footer-arrow-link"
                >
                  <Instagram width={15} height={15} />
                  DM us on Instagram
                  <ArrowUpRight width={13} height={13} />
                </a>
              </li>
              <li>
                <a
                  href={instagramUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="footer-arrow-link"
                >
                  <Mail width={15} height={15} />
                  Order enquiries
                  <ArrowUpRight width={13} height={13} />
                </a>
              </li>
              <li className="footer-hours">
                Farm visits by appointment
                <br />
                Tue–Sun · 8am–5pm
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 Magadha Vana · Farm-grown, forest-first.</p>
          <p className="footer-credit">
            {paletteCredit} landing concept · Farm-grown, forest-first.
          </p>
        </div>
      </div>
    </footer>
  );
}
