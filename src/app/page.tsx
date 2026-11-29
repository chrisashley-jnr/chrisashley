import Link from "next/link";
import { featuredProjects } from "@/data/projects";
import ProjectRow from "@/components/ProjectRow";
import GlassButton from "@/components/GlassButton";
import Slideshow from "@/components/Slideshow";
import SectionHeading from "@/components/SectionHeading";
import ExperienceSection from "@/components/ExperienceSection";
import ConnectSection from "@/components/ConnectSection";

export default function Home() {
  return (
    <main
      id="main"
      className="w-[min(704px,calc(100%-40px))] mx-auto mt-[46px] mb-16 grid grid-cols-2 gap-x-16 gap-y-8
                 max-[680px]:mt-7 max-[680px]:grid-cols-[minmax(0,1fr)_auto] max-[680px]:gap-x-4 max-[680px]:gap-y-[22px]"
    >
      {/* Identity row */}
      <div>
        <h1 className="text-sm leading-[1.35] font-[650]">Christian Ashley</h1>
        <p className="text-quiet">Product Management &amp; Design</p>
      </div>
      <span className="text-quiet self-end text-right">Ghana</span>

      {/* Profile column */}
      <div className="max-[680px]:col-span-full">
        {/* Bio */}
        <div className="[&_p]:text-quiet [&_p]:mb-[11px]">
          <p>
            Assistant Product Manager and Product Designer at{" "}
            <a href="#experience" className="text-ink underline decoration-dotted decoration-[#aaa]">
              PaySwitch
            </a>
            . Previously a freelance Product Manager at SLINT Tech. and Cleva.
          </p>
          <p>
            I work with cross-functional teams to turn business and regulatory requirements into
            simpler payment products, from merchant onboarding to collections and remittances.
          </p>
          <p>
            Reach me by{" "}
            <a
              href="mailto:chrisashley1061@gmail.com"
              className="text-ink underline decoration-dotted decoration-[#aaa]"
            >
              email
            </a>{" "}
            or on{" "}
            <a
              href="https://www.linkedin.com/in/chrisashleyjnr"
              className="text-ink underline decoration-dotted decoration-[#aaa]"
            >
              LinkedIn
            </a>
            .{" "}
            <a
              href="/Christian_Ashley_CV.pdf"
              download
              className="text-ink underline decoration-dotted decoration-[#aaa]"
            >
              Download CV
            </a>
            .
          </p>
        </div>

        {/* Featured projects */}
        <section id="work" className="mt-[30px]">
          <SectionHeading>Featured</SectionHeading>
          <div className="grid gap-2">
            {featuredProjects.map((project) => (
              <ProjectRow key={project.slug} project={project} />
            ))}
          </div>
          <GlassButton href="/projects/archive" className="mt-2.5">
            Full project archive
          </GlassButton>
        </section>

        {/* Experience */}
        <div className="mt-[30px]">
          <ExperienceSection />
        </div>

        {/* Connect */}
        <div className="mt-[30px]">
          <ConnectSection />
        </div>
      </div>

      {/* Sidebar slideshow */}
      <div className="max-[680px]:col-span-full max-[680px]:row-start-2">
        <Slideshow projects={featuredProjects} />
      </div>

      {/* Footer */}
      <footer className="col-span-full text-xs text-quiet">Christian Ashley · Ghana</footer>
    </main>
  );
}
