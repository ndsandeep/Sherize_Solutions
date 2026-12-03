import { Link } from "react-router-dom";
import {
  ArrowRight,
  ExternalLink,
  CheckCircle2,
  Globe,
  Layers,
  Smartphone,
  Cpu,
  ShieldCheck,
  Users,
  PhoneCall,
  Mail,
  MapPin,
  Clock,
} from "lucide-react";
import { PageShell, CTASection } from "@/components/layout/PageShell";
import { Reveal } from "@/components/shared/Reveal";
import { BackButton } from "@/components/layout/BackButton";
import { ServiceMarquee } from "@/components/sections/ServiceMarquee";

import sherizeIcon from "./assets/sherize-icon.png";
import {
  COMPANY_PROFILE,
  SERVICES_PILLARS,
  WEBSITE_PROJECTS,
  WEB_APP_PROJECTS,
  MOBILE_APP_PROJECTS,
  AI_TECH_CAPABILITIES,
  INDUSTRIES_SERVED,
  DELIVERY_PROCESS,
  TALENT_PIPELINE,
} from "./data/portfolioData";
import "./Portfolio.css";

export default function Portfolio() {
  return (
    <div className="portfolio-page-container">
      <PageShell>
        <BackButton />

        {/* 1. Portfolio Introduction & Company Profile */}
        <section className="portfolio-hero">
          <div className="portfolio-container">
            <div className="portfolio-hero-grid">
              <Reveal>
                <span className="portfolio-hero-badge">{COMPANY_PROFILE.eyebrow}</span>
                <h1 className="portfolio-hero-title">{COMPANY_PROFILE.title}</h1>
                <p className="portfolio-hero-tagline">{COMPANY_PROFILE.tagline}</p>
                <p className="portfolio-hero-summary">{COMPANY_PROFILE.summary}</p>

                <div className="portfolio-hero-pills">
                  <span className="portfolio-hero-pill">BPO Support</span>
                  <span className="portfolio-hero-pill">Digital Marketing</span>
                  <span className="portfolio-hero-pill">Websites &amp; Apps</span>
                </div>

                <div className="portfolio-hero-actions">
                  <Link to="/services" className="portfolio-btn-primary">
                    <span>Explore Our Services</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link to="/contact" className="portfolio-btn-secondary">
                    <span>Start a Project</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </Reveal>

              <Reveal delay={0.1}>
                <div className="portfolio-identity-card">
                  <div className="portfolio-identity-top">
                    <img
                      src={sherizeIcon}
                      alt="Sherize Solutions Logo"
                      className="portfolio-identity-logo"
                    />
                    <div>
                      <h3>Who We Are</h3>
                      <span>Hyderabad, India · Serving Worldwide</span>
                    </div>
                  </div>

                  <div className="portfolio-mission-list">
                    <div className="portfolio-mission-box">
                      <h4>Our Mission</h4>
                      <p>{COMPANY_PROFILE.mission}</p>
                    </div>
                    <div className="portfolio-mission-box">
                      <h4>Our Vision</h4>
                      <p>{COMPANY_PROFILE.vision}</p>
                    </div>
                  </div>

                  <div className="portfolio-leadership-row">
                    {COMPANY_PROFILE.leadership.map((leader) => (
                      <div key={leader.name} className="portfolio-leader-item">
                        <span>{leader.role}</span>
                        <strong>{leader.name}</strong>
                        <p>{leader.bio}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        <ServiceMarquee single />

        {/* 2. Our Services and Capabilities */}
        <section className="portfolio-section-light">
          <div className="portfolio-container">
            <Reveal className="portfolio-header">
              <span className="portfolio-eyebrow">
                <span className="portfolio-eyebrow-line" />
                What We Do
                <span className="portfolio-eyebrow-line" />
              </span>
              <h2 className="portfolio-heading-dark">
                Our Services &amp; Capabilities
              </h2>
              <p className="portfolio-subtitle-dark">
                End to end, not one vendor for one task. From your first website to a full
                customer-care desk and a growing online audience, Sherize brings technology and
                people together under one roof.
              </p>
            </Reveal>

            <div className="portfolio-services-grid">
              {SERVICES_PILLARS.map((svc) => (
                <article key={svc.pillar} className="portfolio-service-card">
                  <span className="portfolio-service-code">{svc.code}</span>
                  <h3 className="portfolio-service-title">{svc.pillar}</h3>
                  <span className="portfolio-service-sub">{svc.subtitle}</span>
                  <p className="portfolio-service-desc">{svc.description}</p>
                  <ul className="portfolio-service-list">
                    {svc.items.map((item) => (
                      <li key={item}>
                        <CheckCircle2 className="w-4 h-4 text-[#D6A35B] shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <Link to={svc.serviceLink} className="portfolio-service-link">
                    <span>View Service Details</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </article>
              ))}
            </div>

            <div className="portfolio-industries-strip">
              {INDUSTRIES_SERVED.map((ind) => (
                <div key={ind.name} className="portfolio-industry-chip">
                  <strong>{ind.name}</strong>
                  <span>{ind.detail}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Website Development Projects (All Linked) */}
        <section className="portfolio-section-white">
          <div className="portfolio-container">
            <Reveal className="portfolio-header">
              <span className="portfolio-eyebrow">
                <span className="portfolio-eyebrow-line" />
                Client Work
                <span className="portfolio-eyebrow-line" />
              </span>
              <h2 className="portfolio-heading-dark">Website Development Projects</h2>
              <p className="portfolio-subtitle-dark">
                Live production websites delivered across education, retail, careers, awards, and
                advertising—connected directly to each live domain.
              </p>
            </Reveal>

            <div className="portfolio-projects-grid">
              {WEBSITE_PROJECTS.map((project) => (
                <article key={project.url} className="portfolio-project-card">
                  <div className="portfolio-project-top">
                    <span className="portfolio-project-cat">
                      <Globe className="w-3.5 h-3.5 inline mr-1.5" />
                      {project.category}
                    </span>
                    <span className="portfolio-project-status">{project.status}</span>
                  </div>

                  <h3 className="portfolio-project-name">{project.name}</h3>
                  <p className="portfolio-project-obj">{project.objective}</p>

                  <ul className="portfolio-project-contrib">
                    {project.contributions.map((c) => (
                      <li key={c}>{c}</li>
                    ))}
                  </ul>

                  <div className="portfolio-project-tags">
                    {project.deliverables.map((d) => (
                      <span key={d} className="portfolio-project-tag">
                        {d}
                      </span>
                    ))}
                  </div>

                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="portfolio-project-link"
                  >
                    <span>Visit {project.displayUrl}</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Web Application Projects */}
        <section className="portfolio-section-dark">
          <div className="portfolio-container">
            <Reveal className="portfolio-header">
              <span className="portfolio-eyebrow">
                <span className="portfolio-eyebrow-line" />
                Our Own Product &amp; Portals
                <span className="portfolio-eyebrow-line" />
              </span>
              <h2 className="portfolio-heading-light">Web Application Projects</h2>
              <p className="portfolio-subtitle-light">
                The Sherize BPO Platform—designed and developed in-house so clients see every call,
                outcome, and recording live while teams manage operations securely.
              </p>
            </Reveal>

            <div className="portfolio-webapp-grid">
              {WEB_APP_PROJECTS.map((app) => (
                <article key={app.name} className="portfolio-webapp-card">
                  <div className="portfolio-project-top">
                    <span className="portfolio-eyebrow" style={{ marginBottom: 0 }}>
                      <Layers className="w-4 h-4" />
                      {app.status}
                    </span>
                  </div>
                  <h3>{app.name}</h3>
                  <p>{app.description}</p>
                  <ul className="portfolio-webapp-modules">
                    {app.modules.map((m) => (
                      <li key={m}>
                        <CheckCircle2 className="w-4 h-4 text-[#D6A35B] shrink-0 mt-0.5" />
                        <span>{m}</span>
                      </li>
                    ))}
                  </ul>
                  <a
                    href={app.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="portfolio-btn-primary"
                    style={{ alignSelf: "flex-start" }}
                  >
                    <span>Open {app.displayUrl}</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Mobile Application Projects */}
        <section className="portfolio-section-light">
          <div className="portfolio-container">
            <Reveal className="portfolio-header">
              <span className="portfolio-eyebrow">
                <span className="portfolio-eyebrow-line" />
                Mobile Ecosystem
                <span className="portfolio-eyebrow-line" />
              </span>
              <h2 className="portfolio-heading-dark">Mobile Application Projects</h2>
              <p className="portfolio-subtitle-dark">
                Live agent applications and client/product mobile apps currently in active
                development.
              </p>
            </Reveal>

            <div className="portfolio-mobile-grid">
              {MOBILE_APP_PROJECTS.map((mob) => (
                <article key={mob.name} className="portfolio-mobile-card">
                  <div className="portfolio-project-top">
                    <span className="portfolio-project-cat">
                      <Smartphone className="w-3.5 h-3.5 inline mr-1.5" />
                      {mob.platform}
                    </span>
                    <span className="portfolio-project-status">{mob.status}</span>
                  </div>
                  <h3>{mob.name}</h3>
                  <p>{mob.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 6. AI & Technology Capabilities */}
        <section className="portfolio-section-white">
          <div className="portfolio-container">
            <Reveal className="portfolio-header">
              <span className="portfolio-eyebrow">
                <span className="portfolio-eyebrow-line" />
                Architecture &amp; Compliance
                <span className="portfolio-eyebrow-line" />
              </span>
              <h2 className="portfolio-heading-dark">
                AI, Technology &amp; Digital Capabilities
              </h2>
              <p className="portfolio-subtitle-dark">
                Documented platform capabilities powering Sherize Solutions, with unverified stack
                details transparently marked for confirmation.
              </p>
            </Reveal>

            <div className="portfolio-tech-grid">
              {AI_TECH_CAPABILITIES.map((cap) => (
                <article key={cap.title} className="portfolio-tech-card">
                  <div className="portfolio-project-top">
                    <span className="portfolio-project-cat">
                      <Cpu className="w-3.5 h-3.5 inline mr-1.5" />
                      {cap.status}
                    </span>
                  </div>
                  <h3>{cap.title}</h3>
                  <p>{cap.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 7. Our Approach, Process & Women-First Talent Pipeline */}
        <section className="portfolio-section-dark">
          <div className="portfolio-container">
            <Reveal className="portfolio-header">
              <span className="portfolio-eyebrow">
                <span className="portfolio-eyebrow-line" />
                Delivery &amp; Compliance
                <span className="portfolio-eyebrow-line" />
              </span>
              <h2 className="portfolio-heading-light">Our Approach &amp; Process</h2>
              <p className="portfolio-subtitle-light">
                Every enquiry called (up to 3 attempts per lead, 150 calls/day per dedicated agent),
                100% of calls recorded and QA-reviewed, backed by TRAI &amp; DND compliance.
              </p>
            </Reveal>

            <div className="portfolio-process-steps">
              {DELIVERY_PROCESS.map((p) => (
                <div key={p.step} className="portfolio-process-box">
                  <span className="portfolio-process-num">STEP {p.step}</span>
                  <h3>{p.title}</h3>
                  <p>{p.detail}</p>
                </div>
              ))}
            </div>

            <div className="portfolio-header" style={{ marginBottom: "2rem" }}>
              <span className="portfolio-eyebrow">
                <Users className="w-4 h-4" />
                Women First, Trained Well
              </span>
              <h3 className="portfolio-heading-light" style={{ fontSize: "1.85rem" }}>
                Talent Development &amp; Compliance Promise
              </h3>
            </div>

            <div className="portfolio-webapp-grid">
              <div className="portfolio-webapp-card">
                <span className="portfolio-eyebrow">
                  <Users className="w-4 h-4" />4-Stage Women-First Pipeline
                </span>
                <ul className="portfolio-webapp-modules" style={{ marginBottom: 0 }}>
                  {TALENT_PIPELINE.map((t) => (
                    <li key={t.step}>
                      <CheckCircle2 className="w-4 h-4 text-[#D6A35B] shrink-0 mt-0.5" />
                      <span>
                        <strong>
                          {t.step}. {t.title}:
                        </strong>{" "}
                        {t.detail}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="portfolio-webapp-card">
                <span className="portfolio-eyebrow">
                  <ShieldCheck className="w-4 h-4" />
                  Compliance Promise
                </span>
                <ul className="portfolio-webapp-modules" style={{ marginBottom: 0 }}>
                  <li>
                    <CheckCircle2 className="w-4 h-4 text-[#D6A35B] shrink-0 mt-0.5" />
                    <span>Consent-based data only &amp; scripts approved by you</span>
                  </li>
                  <li>
                    <CheckCircle2 className="w-4 h-4 text-[#D6A35B] shrink-0 mt-0.5" />
                    <span>Opt-outs removed immediately &amp; data used only for your campaign</span>
                  </li>
                  <li>
                    <CheckCircle2 className="w-4 h-4 text-[#D6A35B] shrink-0 mt-0.5" />
                    <span>Every call recorded, customers informed, complaints answered in 48 hrs</span>
                  </li>
                  <li>
                    <CheckCircle2 className="w-4 h-4 text-[#D6A35B] shrink-0 mt-0.5" />
                    <span>TRAI &amp; DND rules followed, hidden customer numbers, encrypted transit</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* 8. Final Contact CTA */}
        <CTASection
          eyebrow="Let's grow together"
          title="Every Client We Serve"
          highlight="Creates an Opportunity."
          text="Start with a small trial campaign, or tell us what you need. Contact us at +91 76720 73746 or info@sherize.in (Mon–Sat, 10am to 7pm IST, Hitech City, Hyderabad)."
          actions={
            <>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-medium btn-glow shine"
              >
                Request a Quotation <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-medium btn-ghost-glass"
              >
                Explore Services <ArrowRight className="h-4 w-4" />
              </Link>
            </>
          }
        />
      </PageShell>
    </div>
  );
}
