import { pageMetadata } from "@/content/metadata";
import { ArchiveDirectory } from "@/components/open/ArchiveDirectory";
import { Contact } from "@/components/open/Sections";
import { SubpageHeader } from "@/components/open/SubpageHeader";
import { siteCopy } from "@/content/copy";
import { allProjects } from "@/content/projects";

export const metadata = pageMetadata(
  "/archive",
  siteCopy.archivePage.title,
  siteCopy.archivePage.lead,
);

export default function ArchivePage() {
  return (
    <div className="subpage">
      <a className="skip" href="#main">
        Skip to archive ledger
      </a>
      <div className="wrap">
        <SubpageHeader currentPath="/archive" />
      </div>

      <main id="main">
        <section className="subpage__header" aria-labelledby="archive-page-title">
          <div className="wrap">
            <p className="subpage__eyebrow mono">
              {allProjects.length} Projects
            </p>
            <div className="subpage__lockup">
              <h1 id="archive-page-title" className="subpage__title">
                {siteCopy.archivePage.title}
              </h1>
              <p className="subpage__lead">{siteCopy.archivePage.lead}</p>
            </div>
          </div>
        </section>

        <ArchiveDirectory />
      </main>

      <Contact />
    </div>
  );
}
