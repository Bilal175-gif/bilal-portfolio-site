import Link from "next/link";

import { SectionLabel } from "@/components/editorial/section-label";
import { contact, profile } from "@/content/profile";

type ContactFooterProps = {
  fullHeight?: boolean;
};

export function ContactFooter({ fullHeight = false }: ContactFooterProps) {
  return (
    <section
      id="contact"
      className={`contact-footer ${fullHeight ? "contact-footer--full" : ""}`}
      aria-labelledby="contact-title"
    >
      <SectionLabel index="05">Contact / Start a conversation</SectionLabel>
      <div className="contact-footer__main" data-reveal>
        <h2 id="contact-title">{contact.title}</h2>
        <p>{contact.description}</p>
        <Link href={contact.primaryCta.href} target="_blank" rel="noreferrer" className="contact-footer__cta">
          {contact.primaryCta.label}
          <span aria-hidden="true">↗</span>
        </Link>
      </div>

      <div className="contact-footer__details" data-reveal>
        <div>
          <span>Location</span>
          <strong>{profile.location}</strong>
        </div>
        <div>
          <span>Availability</span>
          <strong>{profile.availability}</strong>
        </div>
        <div>
          <span>Social</span>
          <Link href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</Link>
        </div>
      </div>

      <div className="contact-footer__marquee" aria-hidden="true" data-type-drift>
        BILAL<span>®</span>BILAL
      </div>
      <div className="contact-footer__legal">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <span>Designed and engineered with intent.</span>
      </div>
    </section>
  );
}
