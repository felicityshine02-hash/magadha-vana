import { HeroCarousel } from "@/components/HeroCarousel";
import { PaletteStrip } from "@/components/PaletteStrip";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteNav } from "@/components/SiteNav";
import { StoryBands } from "@/components/StoryBands";
import type { ThemeId } from "@/lib/content";

type LandingPageProps = {
  theme: ThemeId;
};

export function LandingPage({ theme }: LandingPageProps) {
  return (
    <div className={`site site-landing theme-${theme}`} data-theme={theme}>
      <div className="site-bg" aria-hidden="true" />
      <div className="site-pattern" aria-hidden="true" />

      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <SiteNav theme={theme} cartCount={0} />

      <main id="main" tabIndex={-1}>
        <div className="hero-container">
          <HeroCarousel />
        </div>
        <StoryBands />
        <PaletteStrip theme={theme} />
      </main>

      <SiteFooter theme={theme} />
    </div>
  );
}
