import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { CheckCircle2, ExternalLink, Globe } from "lucide-react";
import { hasFinePointer, prefersReducedMotion } from "@/lib/motion";
import { WEBSITE_PROJECTS } from "../data/portfolioData";

import codewizenImg from "@/assets/images/portfolio/websites/codewizen.png";
import alankritaImg from "@/assets/images/portfolio/websites/alankrita.png";
import hiringmamaImg from "@/assets/images/portfolio/websites/hiringmama.png";
import legendaryImg from "@/assets/images/portfolio/websites/legendary-business-awards.png";
import sinduImg from "@/assets/images/portfolio/websites/sindu-advertisers.png";
import prAgenciesImg from "@/assets/images/portfolio/websites/pr-agencies.png";
import marutiImg from "@/assets/images/portfolio/websites/maruti-jewellery.png";

const EASE_EDITORIAL = [0.22, 1, 0.36, 1];

const PROJECT_SCREENSHOTS = {
  codewizen: { src: codewizenImg, trimTopBar: false },
  alankrita: { src: alankritaImg, trimTopBar: false },
  hiringmama: { src: hiringmamaImg, trimTopBar: false },
  "legendary-business-awards": { src: legendaryImg, trimTopBar: true },
  "sindu-advertisers": { src: sinduImg, trimTopBar: false },
  "pr-agencies": { src: prAgenciesImg, trimTopBar: false },
  "maruti-jewellery": { src: marutiImg, trimTopBar: false },
};

function ProjectShowcaseCard({
  project,
  index,
  reducedMotion,
  canHover,
  registerRowRef,
}) {
  const rowRef = useRef(null);
  const isInView = useInView(rowRef, { once: false, amount: 0.14 });
  const isImageLeft = index % 2 === 0;
  const media = PROJECT_SCREENSHOTS[project.imageKey] || PROJECT_SCREENSHOTS.codewizen;
  const isPreviewStatus = project.status === "Preview Available";

  useEffect(() => {
    registerRowRef(index, rowRef.current);
    return () => registerRowRef(index, null);
  }, [index, registerRowRef]);

  return (
    <article
      ref={rowRef}
      id={`website-project-${project.number}`}
      data-website-project={project.number}
      className="relative grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-11 items-center rounded-3xl border border-[#101D2B]/10 bg-white p-5 sm:p-7 lg:p-9 shadow-[0_24px_60px_-28px_rgba(16,29,43,0.18)]"
    >
      {/* Website Browser Preview — Always first on mobile; alternates left/right on desktop */}
      <motion.div
        initial={
          reducedMotion
            ? false
            : { opacity: 0, y: 20, scale: 0.96 }
        }
        animate={
          reducedMotion || isInView
            ? { opacity: 1, y: 0, scale: 1 }
            : { opacity: 0, y: 20, scale: 0.96 }
        }
        transition={
          reducedMotion
            ? { duration: 0 }
            : isInView
            ? { duration: 0.68, ease: EASE_EDITORIAL }
            : { duration: 0.18, ease: "easeOut" }
        }
        className={`lg:col-span-7 ${isImageLeft ? "lg:order-1" : "lg:order-2"}`}
      >
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${project.name} website (${project.displayUrl})`}
          className={`block relative rounded-2xl overflow-hidden border border-[#D6A35B]/45 bg-[#101D2B] shadow-[0_22px_50px_-20px_rgba(16,29,43,0.34)] ${
            canHover
              ? "group transition-[translate,transform,box-shadow,border-color] duration-[450ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-[#D6A35B] hover:shadow-[0_28px_58px_-18px_rgba(16,29,43,0.42),0_0_24px_-4px_rgba(214,163,91,0.38)]"
              : ""
          }`}
        >
          {/* Minimal Luxury Browser Chrome */}
          <div className="flex items-center justify-between px-4 py-2.5 bg-[#101D2B] border-b border-white/10">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#D6A35B]/85" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#167D8D]/85" />
              <span className="w-2.5 h-2.5 rounded-full bg-white/25" />
            </div>

            <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-white/5 border border-white/10 text-[11px] font-medium text-white/75 truncate max-w-[200px] sm:max-w-[260px]">
              <Globe className="w-3 h-3 text-[#D6A35B] shrink-0" />
              <span className="truncate">{project.displayUrl}</span>
            </div>

            <ExternalLink className="w-3.5 h-3.5 text-[#D6A35B]/80 shrink-0" />
          </div>

          {/* Website Screenshot */}
          <div className="relative aspect-[2.15/1] w-full overflow-hidden bg-[#0D1824]">
            <img
              src={media.src}
              alt={`${project.name} live website preview`}
              loading="lazy"
              decoding="async"
              className={`w-[calc(100%+8px)] max-w-none h-full object-cover ${
                media.trimTopBar ? "object-bottom scale-[1.06]" : "object-top"
              } ${
                canHover
                  ? "transition-[scale,transform] duration-[450ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                  : ""
              }`}
            />

            {/* Glare Hover Golden Sweep */}
            {canHover && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
              >
                <span
                  className="block h-full w-full -translate-x-[125%] opacity-0 transition-[translate,transform,opacity] duration-[480ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-[125%] group-hover:opacity-100"
                  style={{
                    background:
                      "linear-gradient(115deg, transparent 22%, rgba(214, 163, 91, 0.1) 38%, rgba(255, 238, 194, 0.34) 50%, rgba(214, 163, 91, 0.1) 62%, transparent 78%)",
                  }}
                />
              </div>
            )}
          </div>
        </a>
      </motion.div>

      {/* Project Information Column */}
      <motion.div
        initial={
          reducedMotion
            ? false
            : { opacity: 0, x: isImageLeft ? 24 : -24 }
        }
        animate={
          reducedMotion || isInView
            ? { opacity: 1, x: 0 }
            : { opacity: 0, x: isImageLeft ? 24 : -24 }
        }
        transition={
          reducedMotion
            ? { duration: 0 }
            : isInView
            ? { duration: 0.68, delay: 0.08, ease: EASE_EDITORIAL }
            : { duration: 0.18, delay: 0, ease: "easeOut" }
        }
        className={`lg:col-span-5 flex flex-col ${isImageLeft ? "lg:order-2" : "lg:order-1"}`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div className="inline-flex items-center gap-2.5">
            <span className="font-display text-2xl sm:text-3xl font-semibold text-[#D6A35B] leading-none">
              {project.number}
            </span>
            <span className="h-px w-6 bg-[#D6A35B]/70" />
            <span className="text-[11px] font-bold tracking-[0.18em] uppercase text-[#167D8D]">
              {project.category}
            </span>
          </div>

          <span
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold border ${
              isPreviewStatus
                ? "bg-[#D6A35B]/15 text-[#9A6A24] border-[#D6A35B]/45"
                : "bg-[#167D8D]/10 text-[#167D8D] border-[#167D8D]/25"
            }`}
          >
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                isPreviewStatus ? "bg-[#D6A35B]" : "bg-[#167D8D]"
              }`}
            />
            {project.status}
          </span>
        </div>

        <h3 className="font-display text-2xl sm:text-[28px] font-bold text-[#101D2B] tracking-tight leading-snug mb-2.5">
          {project.name}
        </h3>

        <p className="text-sm sm:text-[15px] text-[#334155] leading-relaxed mb-4">
          {project.objective}
        </p>

        {project.statusNote && (
          <p className="text-xs font-medium text-[#9A6A24] bg-[#D6A35B]/10 border border-[#D6A35B]/30 rounded-lg px-3 py-2 mb-4">
            {project.statusNote}
          </p>
        )}

        <ul className="space-y-2 mb-5">
          {project.contributions.map((item) => (
            <li key={item} className="flex items-start gap-2.5 text-xs sm:text-[13px] text-[#475569] leading-relaxed">
              <CheckCircle2 className="w-4 h-4 text-[#D6A35B] shrink-0 mt-0.5" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap gap-2 mb-5">
          {project.deliverables.map((tag) => (
            <span
              key={tag}
              className="text-[11px] font-medium px-2.5 py-1 rounded-md bg-[#FAF9F6] border border-[#101D2B]/10 text-[#101D2B]"
            >
              {tag}
            </span>
          ))}
        </div>

        <div>
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-white bg-[#101D2B] hover:bg-[#167D8D] border border-[#D6A35B]/45 shadow-sm transition-colors duration-300"
          >
            <span>{project.ctaLabel}</span>
            <ExternalLink className="w-4 h-4 text-[#D6A35B]" />
          </a>
        </div>
      </motion.div>
    </article>
  );
}

export function PortfolioWebsitesShowcase() {
  const headerRef = useRef(null);
  const rowRefs = useRef([]);
  const isHeaderInView = useInView(headerRef, { once: false, amount: 0.15 });

  const [activeIndex, setActiveIndex] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(() => prefersReducedMotion());
  const [canHover, setCanHover] = useState(
    () => typeof window !== "undefined" && hasFinePointer() && !prefersReducedMotion(),
  );

  useEffect(() => {
    if (typeof window === "undefined") return undefined;
    const rmQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const fpQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => {
      const rm = rmQuery.matches;
      setReducedMotion(rm);
      setCanHover(!rm && fpQuery.matches);
    };
    update();
    rmQuery.addEventListener("change", update);
    fpQuery.addEventListener("change", update);
    return () => {
      rmQuery.removeEventListener("change", update);
      fpQuery.removeEventListener("change", update);
    };
  }, []);

  const registerRowRef = (idx, el) => {
    rowRefs.current[idx] = el;
  };

  // Track currently visible project (1..7) continuously in both scroll directions
  useEffect(() => {
    const els = rowRefs.current.filter(Boolean);
    if (!els.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = els.indexOf(entry.target);
            if (idx !== -1) setActiveIndex(idx);
          }
        });
      },
      { rootMargin: "-32% 0px -45% 0px", threshold: 0.05 },
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const jumpToProject = (idx) => {
    const target = rowRefs.current[idx];
    if (target) {
      target.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "center" });
    }
  };

  const activeProject = WEBSITE_PROJECTS[activeIndex] || WEBSITE_PROJECTS[0];

  return (
    <section
      id="website-projects"
      aria-label="Website Development Projects"
      className="relative bg-[#FAF9F6] py-16 sm:py-20 lg:py-24 overflow-x-clip"
    >
      <div className="w-[92%] max-w-[1280px] mx-auto">
        {/* Centered Header */}
        <div ref={headerRef} className="text-center max-w-[780px] mx-auto mb-10 sm:mb-14">
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 10 }}
            animate={
              reducedMotion || isHeaderInView
                ? { opacity: 1, y: 0 }
                : { opacity: 0, y: 10 }
            }
            transition={
              reducedMotion
                ? { duration: 0 }
                : isHeaderInView
                ? { duration: 0.55, ease: EASE_EDITORIAL }
                : { duration: 0.16, ease: "easeOut" }
            }
            className="inline-flex items-center gap-2.5 mb-3"
          >
            <span className="h-px w-6 bg-[#D6A35B]" />
            <span className="text-xs font-bold tracking-[0.22em] uppercase text-[#167D8D]">
              CLIENT WORK
            </span>
            <span className="h-px w-6 bg-[#D6A35B]" />
          </motion.div>

          <motion.h2
            initial={reducedMotion ? false : { opacity: 0, y: 14 }}
            animate={
              reducedMotion || isHeaderInView
                ? { opacity: 1, y: 0 }
                : { opacity: 0, y: 14 }
            }
            transition={
              reducedMotion
                ? { duration: 0 }
                : isHeaderInView
                ? { duration: 0.65, delay: 0.06, ease: EASE_EDITORIAL }
                : { duration: 0.16, ease: "easeOut" }
            }
            className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#101D2B] mb-3.5"
          >
            Website Development Projects
          </motion.h2>

          <motion.p
            initial={reducedMotion ? false : { opacity: 0, y: 12 }}
            animate={
              reducedMotion || isHeaderInView
                ? { opacity: 1, y: 0 }
                : { opacity: 0, y: 12 }
            }
            transition={
              reducedMotion
                ? { duration: 0 }
                : isHeaderInView
                ? { duration: 0.6, delay: 0.12, ease: EASE_EDITORIAL }
                : { duration: 0.16, ease: "easeOut" }
            }
            className="text-sm sm:text-base text-[#4F789E] leading-relaxed"
          >
            Explore the digital experiences we build across education, retail, careers, business awards, advertising, media, and luxury jewellery.
          </motion.p>
        </div>

        {/* Sticky Progress Indicator Bar (Desktop sticky; clean inline pill on mobile) */}
        <div
          data-projects-progress="true"
          className="lg:sticky lg:top-[84px] z-20 mb-8 sm:mb-10 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#D6A35B]/35 bg-[#101D2B]/95 backdrop-blur-md px-4 sm:px-6 py-3 text-white shadow-[0_14px_34px_-16px_rgba(16,29,43,0.45)]"
        >
          <div className="flex items-center gap-3 min-w-0">
            <span className="text-xs font-bold tracking-[0.2em] uppercase text-[#D6A35B] shrink-0">
              Project {activeProject.number} / {String(WEBSITE_PROJECTS.length).padStart(2, "0")}
            </span>
            <span className="h-3.5 w-px bg-white/20 shrink-0" />
            <span className="text-xs sm:text-sm font-medium text-white/90 truncate">
              {activeProject.name}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            {WEBSITE_PROJECTS.map((proj, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={proj.number}
                  type="button"
                  onClick={() => jumpToProject(idx)}
                  aria-label={`Jump to project ${proj.number}: ${proj.name}`}
                  aria-current={isActive ? "step" : undefined}
                  className={`px-2 py-1 rounded-md text-[11px] font-semibold transition-all duration-200 cursor-pointer ${
                    isActive
                      ? "bg-[#D6A35B] text-[#101D2B]"
                      : "bg-white/10 text-white/75 hover:bg-white/20"
                  }`}
                >
                  {proj.number}
                </button>
              );
            })}
          </div>
        </div>

        {/* Alternating Stacked Project Showcase */}
        <div className="space-y-8 sm:space-y-12">
          {WEBSITE_PROJECTS.map((project, index) => (
            <ProjectShowcaseCard
              key={project.number}
              project={project}
              index={index}
              reducedMotion={reducedMotion}
              canHover={canHover}
              registerRowRef={registerRowRef}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
