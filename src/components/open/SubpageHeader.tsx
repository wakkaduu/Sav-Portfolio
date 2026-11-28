import Link from "next/link";
import { developerProfile } from "@/content/profile";

export function SubpageHeader({
  currentPath,
}: {
  currentPath?: "/work" | "/archive" | "/about" | "/contact";
}) {
  return (
    <header className="top">
      <div className="top__bar">
        <Link className="brand" href="/">
          {developerProfile.brand}
          <span className="brand__dot" aria-hidden="true" />
          <span className="sr-only">. — Home</span>
        </Link>
        <nav aria-label="Primary" className="top__nav">
          {developerProfile.navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={currentPath === item.href ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="top__meta">
          <span>
            {developerProfile.name} · {developerProfile.year}
          </span>
          <br />
          <span className="top__links">
            <a
              href={developerProfile.github.href}
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
            <a
              href={developerProfile.linkedin.href}
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
            <a
              href={developerProfile.resumeSlot.requestHref}
              title={developerProfile.resumeSlot.status}
            >
              {developerProfile.resumeSlot.label}
            </a>
          </span>
        </div>
      </div>
      <nav aria-label="Mobile navigation" className="subpage__mobnav mono">
        <Link href="/">Home</Link>
        {developerProfile.navigation.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            aria-current={currentPath === item.href ? "page" : undefined}
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
