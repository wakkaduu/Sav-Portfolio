import { OpenProvider } from "@/components/open/OpenProvider";
import { Hero } from "@/components/open/Hero";
import { Nav } from "@/components/open/Nav";
import { About, Archive, Contact } from "@/components/open/Sections";
import { CloudChain } from "@/components/open/projects/CloudChain";
import { Digima } from "@/components/open/projects/Digima";
import { EchoPair } from "@/components/open/projects/EchoPair";
import { HoneBill } from "@/components/open/projects/HoneBill";
import { Scamstage } from "@/components/open/projects/Scamstage";
import { Sentinel } from "@/components/open/projects/Sentinel";

export default function HomePage() {
  return (
    <OpenProvider>
      <a className="skip" href="#main">
        Skip to the work
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <div id="work">
          <Scamstage />
          <Sentinel />
          <HoneBill />
          <Digima />
          <EchoPair />
          <CloudChain />
        </div>
        <Archive />
        <About />
      </main>
      <Contact />
    </OpenProvider>
  );
}
