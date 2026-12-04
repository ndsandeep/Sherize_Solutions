import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import {
  Briefcase,
  Building2,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  GraduationCap,
  IndianRupee,
  Languages,
  Mail,
  MapPin,
  Phone,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { prefersReducedMotion } from "@/lib/motion";

const EASE_EDITORIAL = [0.22, 1, 0.36, 1];
const APPLY_MAILTO_HREF = "mailto:hr@sherize.in?subject=Application%20for%20Customer%20Care%20Executive";

const JOB_HIGHLIGHTS = [
  {
    icon: MapPin,
    label: "Location",
    value: "Hyderabad",
  },
  {
    icon: Building2,
    label: "Work Mode",
    value: "Hybrid, with regular office reporting",
  },
  {
    icon: Briefcase,
    label: "Employment",
    value: "6-month internship followed by full-time employment",
  },
  {
    icon: IndianRupee,
    label: "Full-time Package",
    value: "₹3 LPA after internship",
    highlight: true,
  },
  {
    icon: TrendingUp,
    label: "Incentives",
    value: "Performance-based incentives",
  },
  {
    icon: Clock,
    label: "Working Hours",
    value: "10:00 AM – 7:00 PM, including a one-hour break",
  },
  {
    icon: GraduationCap,
    label: "Qualification",
    value: "12th pass / Any graduate",
  },
  {
    icon: Sparkles,
    label: "Experience",
    value: "Freshers and experienced candidates welcome",
  },
  {
    icon: Languages,
    label: "Languages",
    value: "Telugu and English (Hindi is a plus)",
  },
];

const ROLES_RESPONSIBILITIES = [
  "Handle inbound and outbound customer calls professionally.",
  "Understand customer queries and provide accurate solutions.",
  "Explain client products and services.",
  "Follow up with leads and customers.",
  "Book appointments with interested customers.",
  "Update call details and customer status in the CRM.",
  "Schedule and complete callbacks.",
  "Escalate complex issues to the appropriate team.",
  "Maintain professional communication.",
  "Meet daily targets and quality standards.",
];

const REQUIREMENTS = [
  "Good communication and listening skills.",
  "Basic computer knowledge, including CRM, Excel and typing.",
  "Willingness to work in hybrid mode and report to the Hyderabad office when required.",
];

const WHAT_WE_OFFER = [
  "Fixed day shift with no night shifts.",
  "Hands-on training on Sherize's calling CRM.",
  "Full-time role with a ₹3 LPA package after the internship.",
  "Performance-based incentives.",
  "Career growth opportunities to Team Leader and Quality Analyst roles.",
];

export function CareersHiring() {
  const headerRef = useRef(null);
  const contentRef = useRef(null);
  const isHeaderInView = useInView(headerRef, { once: false, amount: "some" });
  const isContentInView = useInView(contentRef, { once: false, amount: "some" });

  const [isExpanded, setIsExpanded] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(() => prefersReducedMotion());

  useEffect(() => {
    if (typeof window === "undefined") return undefined;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return (
    <section
      id="current-openings"
      aria-label="Current Job Openings"
      className="relative py-20 sm:py-24 lg:py-28 overflow-x-clip text-white border-y border-white/10"
      style={{
        background:
          "linear-gradient(180deg, #101D2B 0%, #0D1B28 52%, #0F2734 100%)",
      }}
    >
      {/* Subtle Brand Atmospheric Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 w-[460px] h-[460px] rounded-full opacity-35 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(22, 125, 141, 0.36) 0%, transparent 70%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-1/5 w-[400px] h-[400px] rounded-full opacity-25 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(214, 163, 91, 0.26) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 w-full max-w-[1240px] mx-auto px-5 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          ref={headerRef}
          initial={reducedMotion ? false : { opacity: 0, y: 22 }}
          animate={
            reducedMotion || isHeaderInView
              ? { opacity: 1, y: 0 }
              : { opacity: 0, y: 22 }
          }
          transition={
            reducedMotion
              ? { duration: 0 }
              : isHeaderInView
              ? { duration: 0.65, ease: EASE_EDITORIAL }
              : { duration: 0.2, ease: "easeOut" }
          }
          className="text-center max-w-3xl mx-auto mb-14 sm:mb-16"
        >
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#167D8D]/20 border border-[#167D8D]/45 mb-5">
            <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
              {!reducedMotion && (
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              )}
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
            </span>
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#FAF9F6]">
              WE&apos;RE HIRING
            </span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-white leading-tight mb-4">
            Your Next Career Starts Here.
          </h2>

          <p className="text-base sm:text-lg text-white/75 leading-relaxed font-light">
            Build your career with Sherize Solutions and discover opportunities to learn,
            grow, and succeed.
          </p>
        </motion.div>

        {/* Open Two-Column Recruitment Layout (No Boxed Cards) */}
        <motion.div
          ref={contentRef}
          initial={reducedMotion ? false : { opacity: 0, y: 24 }}
          animate={
            reducedMotion || isContentInView
              ? { opacity: 1, y: 0 }
              : { opacity: 0, y: 24 }
          }
          transition={
            reducedMotion
              ? { duration: 0 }
              : isContentInView
              ? { duration: 0.68, delay: 0.08, ease: EASE_EDITORIAL }
              : { duration: 0.2, ease: "easeOut" }
          }
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            {/* Left Column: Role, Description, Compensation Highlight, Actions & Contact */}
            <div className="lg:col-span-5 space-y-7">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#5CC2D0] mb-3">
                  <Building2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Sherize Solutions Private Limited</span>
                </div>

                <h3 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight leading-tight">
                  Customer Care Executive
                </h3>

                <p className="mt-4 text-base text-white/75 leading-relaxed">
                  Structured internship-to-full-time pathway in customer support, inbound and
                  outbound calling, lead follow-ups, and CRM-based appointment booking.
                </p>
              </div>

              {/* Open Compensation Emphasis (No Box Border) */}
              <div className="border-l-2 border-[#D6A35B] pl-5 py-1">
                <div className="text-xs font-bold uppercase tracking-[0.2em] text-white/60 mb-1.5">
                  Full-time Compensation
                </div>
                <div className="font-display text-2xl sm:text-3xl font-bold text-[#D6A35B] tracking-tight">
                  ₹3 LPA{" "}
                  <span className="text-base sm:text-lg font-medium text-[#E8C48B]">
                    after internship
                  </span>
                </div>
                <p className="mt-1.5 text-sm text-white/80">
                  Plus performance-based incentives
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <a
                  href={APPLY_MAILTO_HREF}
                  className="relative z-10 inline-flex items-center justify-center gap-2.5 rounded-xl px-6 py-3.5 text-sm font-bold text-[#101D2B] bg-[#D6A35B] hover:bg-[#E2B470] shadow-[0_12px_30px_-10px_rgba(214,163,91,0.6)] transition-all duration-200 hover:-translate-y-0.5 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D6A35B]"
                >
                  <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Apply Now</span>
                </a>

                <button
                  type="button"
                  onClick={() => setIsExpanded((prev) => !prev)}
                  aria-expanded={isExpanded}
                  aria-controls="cce-job-details"
                  className="inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-semibold text-white bg-white/[0.06] hover:bg-[#167D8D]/25 border border-white/20 hover:border-[#167D8D]/70 transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#167D8D]"
                >
                  <span>{isExpanded ? "Hide Details" : "View Job Details"}</span>
                  {isExpanded ? (
                    <ChevronUp className="w-4 h-4 text-[#D6A35B]" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-[#D6A35B]" aria-hidden="true" />
                  )}
                </button>
              </div>

              {/* Direct Clickable HR Phone */}
              <div className="pt-4 border-t border-white/10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-white/80">
                <a
                  href="tel:+917672073746"
                  className="relative z-10 inline-flex items-center gap-2 hover:text-[#D6A35B] transition-colors cursor-pointer"
                >
                  <Phone className="w-4 h-4 text-[#5CC2D0] shrink-0" aria-hidden="true" />
                  <span>+91 76720 73746</span>
                </a>
              </div>
            </div>

            {/* Right Column: Open Icon & Separator Spec List (No Boxed Cards) */}
            <div className="lg:col-span-7 divide-y divide-white/10 border-t border-b border-white/10">
              {JOB_HIGHLIGHTS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-6 group"
                  >
                    <div className="flex items-center gap-3.5 shrink-0">
                      <Icon
                        className={`w-4 h-4 shrink-0 transition-transform duration-200 group-hover:scale-110 ${
                          item.highlight ? "text-[#D6A35B]" : "text-[#5CC2D0]"
                        }`}
                        aria-hidden="true"
                      />
                      <span className="text-xs font-semibold uppercase tracking-[0.18em] text-white/55">
                        {item.label}
                      </span>
                    </div>

                    <div
                      className={`text-sm sm:text-base sm:text-right leading-snug ${
                        item.highlight
                          ? "font-semibold text-[#D6A35B]"
                          : "font-medium text-white/90"
                      }`}
                    >
                      {item.value}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Expandable Complete Job Description (Smooth Inline Expansion, Open Columns) */}
          <AnimatePresence initial={false}>
            {isExpanded && (
              <motion.div
                id="cce-job-details"
                key="cce-job-details"
                initial={reducedMotion ? false : { opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={reducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                transition={
                  reducedMotion
                    ? { duration: 0 }
                    : { duration: 0.38, ease: EASE_EDITORIAL }
                }
                className="overflow-hidden"
              >
                <div className="mt-12 pt-10 border-t border-white/15 grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-12">
                  {/* Roles & Responsibilities */}
                  <div>
                    <h4 className="font-display text-lg font-semibold text-white mb-5 flex items-center gap-2.5">
                      <span className="h-2 w-2 rounded-full bg-[#D6A35B]" aria-hidden="true" />
                      Roles &amp; Responsibilities
                    </h4>
                    <ul className="space-y-3 text-sm sm:text-[15px] text-white/80 leading-relaxed">
                      {ROLES_RESPONSIBILITIES.map((point) => (
                        <li key={point} className="flex items-start gap-2.5">
                          <CheckCircle2
                            className="w-4 h-4 text-[#167D8D] shrink-0 mt-1"
                            aria-hidden="true"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Requirements */}
                  <div className="lg:border-l lg:border-white/10 lg:pl-10">
                    <h4 className="font-display text-lg font-semibold text-white mb-5 flex items-center gap-2.5">
                      <span className="h-2 w-2 rounded-full bg-[#167D8D]" aria-hidden="true" />
                      Requirements
                    </h4>
                    <ul className="space-y-3.5 text-sm sm:text-[15px] text-white/80 leading-relaxed">
                      {REQUIREMENTS.map((point) => (
                        <li key={point} className="flex items-start gap-2.5">
                          <CheckCircle2
                            className="w-4 h-4 text-[#D6A35B] shrink-0 mt-1"
                            aria-hidden="true"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* What We Offer */}
                  <div className="lg:border-l lg:border-white/10 lg:pl-10">
                    <h4 className="font-display text-lg font-semibold text-[#D6A35B] mb-5 flex items-center gap-2.5">
                      <span className="h-2 w-2 rounded-full bg-[#D6A35B]" aria-hidden="true" />
                      What We Offer
                    </h4>
                    <ul className="space-y-3.5 text-sm sm:text-[15px] text-white/85 leading-relaxed">
                      {WHAT_WE_OFFER.map((point) => (
                        <li key={point} className="flex items-start gap-2.5">
                          <CheckCircle2
                            className="w-4 h-4 text-[#D6A35B] shrink-0 mt-1"
                            aria-hidden="true"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
