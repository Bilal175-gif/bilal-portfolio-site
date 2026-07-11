import Link from "next/link";

import { SplitText } from "@/components/editorial/split-text";
import { profile } from "@/content/profile";

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__display hero__display--top">
        <h1 id="hero-title">
          <SplitText text="FRONTEND" />
        </h1>
      </div>

      <div className="hero__meta hero__meta--craft" data-hero-meta>
        <span>Digital craft</span>
        <span>Next.js · GSAP</span>
      </div>
      <div className="hero__meta hero__meta--location" data-hero-meta>
        <span>Based in</span>
        <span>{profile.location}</span>
      </div>
      <div className="hero__meta hero__meta--availability" data-hero-meta>
        <span>Current status</span>
        <span>Available</span>
      </div>

      <div className="hero__identity" data-hero-meta>
        <p className="hero__role">{profile.role}</p>
        <p className="hero__name">{profile.name}</p>
        <p className="hero__tagline">{profile.tagline}</p>
      </div>

      <Link href="/work" className="hero__work-link" data-hero-meta>
        <span>Selected work</span>
        <span aria-hidden="true">↓</span>
      </Link>

      <div className="hero__display hero__display--bottom" aria-hidden="true" data-type-drift>
        <SplitText text="DEVELOPER" decorative />
      </div>
    </section>
  );
}
