import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { TrueFocus } from "./TrueFocus";

const PROCESS_STEPS = [
  {
    num: "01",
    stepLabel: "step 1",
    title: "Discover",
    desc: "We immerse ourselves in your business objectives, target audience, and market landscape to uncover high-impact opportunities.",
    deliverables: ["Stakeholder Alignment", "Market & UX Research", "Technical Audit"],
  },
  {
    num: "02",
    stepLabel: "step 2",
    title: "Plan",
    desc: "We translate insights into a crystal-clear execution blueprint, sprint schedule, and scalable system architecture.",
    deliverables: ["System Blueprint", "Sprint Roadmap", "Resource Planning"],
  },
  {
    num: "03",
    stepLabel: "step 3",
    title: "Design",
    desc: "Our designers craft intuitive user journeys, modern visual systems, and interactive prototypes built to convert.",
    deliverables: ["Wireframes & Flows", "Brand Design System", "Interactive Prototype"],
  },
  {
    num: "04",
    stepLabel: "step 4",
    title: "Develop",
    desc: "Our engineers build fast, modular, production-ready applications with modern frameworks and seamless integrations.",
    deliverables: ["Frontend & Backend", "API Integrations", "CI/CD Automation"],
  },
  {
    num: "05",
    stepLabel: "step 5",
    title: "Test",
    desc: "Every feature undergoes rigorous automated and manual testing across devices for zero defects and peak performance.",
    deliverables: ["Cross-Device QA", "Security Hardening", "Speed Benchmarks"],
  },
  {
    num: "06",
    stepLabel: "step 6",
    title: "Launch & Support",
    desc: "We execute a smooth zero-downtime launch and provide proactive monitoring, updates, and dedicated ongoing support.",
    deliverables: ["Zero-Downtime Launch", "Live Telemetry", "24/7 Dedicated Support"],
  },
];

export function ServicesProcess() {
  const timelineRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 75%"],
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <section className="services-process-section">
      {/* Subtle Ambient Glows */}
      <div className="services-process-bg-glow services-process-glow-left" aria-hidden="true" />
      <div className="services-process-bg-glow services-process-glow-right" aria-hidden="true" />

      <div className="services-process-container">
        {/* Header with TrueFocus */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="services-process-header"
        >
          <span className="services-process-eyebrow">The Process</span>
          <TrueFocus
            sentence="OUR PROCESS"
            borderColor="#D6A35B"
            glowColor="rgba(214, 163, 91, 0.55)"
            blurAmount={3.5}
            animationDuration={0.5}
            pauseBetweenAnimations={1.3}
          />
          <p className="services-process-subtitle">
            A streamlined, transparent workflow that guides every project from initial vision to scalable launch.
          </p>
        </motion.div>

        {/* Vertical Scroll-Driven Center Timeline */}
        <div ref={timelineRef} className="services-tl-wrapper">
          {/* Center Track Line (Base + Scroll-Driven Gold Fill) */}
          <div className="services-tl-line-track" aria-hidden="true">
            <div className="services-tl-line-base" />
            <motion.div
              className="services-tl-line-progress"
              style={{ scaleY, transformOrigin: "top" }}
            />
          </div>

          <div className="services-tl-list">
            {PROCESS_STEPS.map((step, index) => {
              const isLeft = index % 2 === 0;

              return (
                <motion.div
                  key={step.num}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className={`services-tl-row ${isLeft ? "is-left" : "is-right"}`}
                >
                  {/* Node Dot on the Middle Line */}
                  <motion.div
                    initial={{ scale: 0.7, opacity: 0.5 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: false, amount: 0.6 }}
                    transition={{ duration: 0.35 }}
                    className="services-tl-node"
                    aria-hidden="true"
                  >
                    <span className="services-tl-node-inner" />
                  </motion.div>

                  {/* Step Content (Alternating Left / Right of Middle Line) */}
                  <div className="services-tl-content">
                    <span className="services-tl-step-label">{step.stepLabel}</span>
                    <h3 className="services-tl-step-title">
                      {step.num}. {step.title}
                    </h3>
                    <p className="services-tl-step-desc">{step.desc}</p>
                    <div className="services-tl-deliverables">
                      {step.deliverables.map((item) => (
                        <span key={item} className="services-tl-chip">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
