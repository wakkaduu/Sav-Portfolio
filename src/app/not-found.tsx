import Link from "next/link";
import { SubpageHeader } from "@/components/open/SubpageHeader";

export default function NotFound() {
  return (
    <div className="subpage">
      <div className="wrap">
        <SubpageHeader />
      </div>
      <main id="main" className="subpage__header">
        <div className="wrap">
          <p className="subpage__eyebrow mono">404</p>
          <h1 className="subpage__title">Page not found</h1>
          <p className="subpage__lead">The page may have moved or the address may be incorrect.</p>
          <Link className="text-link" href="/work">Browse featured work</Link>
        </div>
      </main>
    </div>
  );
}
