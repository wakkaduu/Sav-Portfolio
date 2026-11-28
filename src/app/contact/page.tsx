import { pageMetadata } from "@/content/metadata";
import Link from "next/link";
import { Contact } from "@/components/open/Sections";
import { SubpageHeader } from "@/components/open/SubpageHeader";
import { siteCopy } from "@/content/copy";
import { developerProfile } from "@/content/profile";

export const metadata = pageMetadata(
  "/contact",
  "Contact",
  developerProfile.availability,
);

export default function ContactPage() {
  return (
    <div className="subpage">
      <a className="skip" href="#main">
        Skip to direct contact details
      </a>
      <div className="wrap">
        <SubpageHeader currentPath="/contact" />
      </div>

      <main id="main">
        <section className="subpage__header" aria-labelledby="contact-route-title">
          <div className="wrap">
            <p className="mono" style={{ margin: "24px 0 0", color: "var(--color-mute)" }}>
              {siteCopy.contactPage.eyebrow}
            </p>
            <h1 id="contact-route-title" className="subpage__title">
              {siteCopy.contactPage.title}
            </h1>
            <p className="subpage__lead">{developerProfile.availability}</p>
            <div className="p-links" style={{ marginTop: 24 }}>
              <a
                className="text-link"
                href={developerProfile.resumeSlot.requestHref}
                title={developerProfile.resumeSlot.status}
              >
                {siteCopy.contactPage.requestResume}{" "}
                <span className="arrow" aria-hidden="true">
                  ↗
                </span>
              </a>
              <Link className="text-link" href="/work">
                {siteCopy.contactPage.exploreFeatured}{" "}
                <span className="arrow" aria-hidden="true">
                  →
                </span>
              </Link>
              <Link className="text-link" href="/">
                {siteCopy.contactPage.backHome}{" "}
                <span className="arrow" aria-hidden="true">
                  →
                </span>
              </Link>
            </div>
          </div>
        </section>

        <Contact />
      </main>
    </div>
  );
}
