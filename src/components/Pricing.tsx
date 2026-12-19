// Step 7: Pricing with a monthly/yearly switch.
// Save as src/components/Pricing.tsx

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { plans } from "../data";
import Blob from "./Blob";
import FadeUp from "./FadeUp";

const springHover = { type: "spring" as const, stiffness: 260, damping: 20 };

export default function Pricing() {
  // yearly = is the yearly price showing?
  const [yearly, setYearly] = useState(false);
  const reduce = useReducedMotion();

  return (
    <section className="section section-blush" id="pricing">
      <Blob color="sage-light" className="pricing-blob-a" parallax={12} />
      <Blob color="lavender" className="pricing-blob-b" parallax={16} />

      <div className="container pricing-inner">
        <FadeUp>
          <span className="eyebrow">Pricing</span>
          <h2 className="section-title">
            Plans that <em>grow</em> with you.
          </h2>
          <p className="section-sub">Start free. Upgrade when you're ready. No surprises.</p>
        </FadeUp>

        <FadeUp delay={0.1}>
          <div className="billing">
            <span className={`billing-option ${!yearly ? "active" : ""}`}>Monthly</span>

            {/* role="switch" tells screen readers this is an on/off control. aria-checked gives its state. */}
            <button
              type="button"
              role="switch"
              aria-checked={yearly}
              aria-label="Bill yearly and save 20 percent"
              className={`billing-switch ${yearly ? "on" : ""}`}
              onClick={() => setYearly((v) => !v)}
            >
              <motion.span
                className="billing-knob"
                animate={{ x: yearly ? 24 : 0 }}
                transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 400, damping: 30 }}
              />
            </button>

            <span className={`billing-option ${yearly ? "active" : ""}`}>
              Yearly <span className="pill pill-sage billing-save">Save 20%</span>
            </span>
          </div>
        </FadeUp>

        <div className="pricing-grid">
          {plans.map((plan, i) => {
            const price = yearly ? plan.yearly : plan.monthly;
            return (
              <FadeUp key={plan.name} delay={i * 0.1}>
                <motion.article
                  className={`card plan ${plan.highlighted ? "plan-featured" : ""}`}
                  whileHover={reduce ? undefined : { y: -8 }}
                  transition={springHover}
                >
                  {plan.highlighted && (
                    <span className="pill pill-blush plan-badge">Most popular</span>
                  )}

                  <h3>{plan.name}</h3>
                  <p className="plan-desc">{plan.description}</p>

                  {/* aria-live announces the new price when billing changes. */}
                  <div className="plan-price" aria-live="polite">
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.span
                        key={`${plan.name}-${yearly}`}
                        className="plan-amount"
                        initial={reduce ? false : { opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={reduce ? undefined : { opacity: 0, y: -10 }}
                        transition={{ duration: 0.3 }}
                      >
                        {price === 0 ? "Free" : `$${price}`}
                      </motion.span>
                    </AnimatePresence>
                    {price !== 0 && (
                      <span className="plan-unit">
                        {yearly ? "/ month, billed yearly" : "/ month"}
                      </span>
                    )}
                  </div>

                  <ul className="plan-list">
                    {plan.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>

                  <a
                    href="#signup"
                    className={`btn btn-block ${plan.highlighted ? "btn-primary" : "btn-ghost"}`}
                  >
                    {plan.monthly === 0 ? "Get started free" : "Start 14-day trial"}
                  </a>
                </motion.article>
              </FadeUp>
            );
          })}
        </div>
      </div>
    </section>
  );
}
