// Step 8: FAQ accordion in the soft style.
// Save as src/components/FAQ.tsx

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { faqs } from "../data";
import Blob from "./Blob";
import FadeUp from "./FadeUp";

export default function FAQ() {
  const reduce = useReducedMotion();
  // Only one answer is open at a time. null means all are closed.
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="section section-cream" id="faq">
      <Blob color="lavender" className="faq-blob-a" parallax={12} />
      <Blob color="sage-light" className="faq-blob-b" parallax={10} />

      <div className="container narrow faq-inner">
        <FadeUp>
          <span className="eyebrow">FAQ</span>
          <h2 className="section-title">
            Questions, <em>answered.</em>
          </h2>
        </FadeUp>

        <div className="faq-list">
          {faqs.map((item, i) => {
            const isOpen = openIndex === i;
            const panelId = `faq-panel-${i}`;
            const buttonId = `faq-button-${i}`;

            return (
              <FadeUp key={item.q} delay={i * 0.06}>
                <div className="faq-item">
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      className="faq-question"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenIndex(isOpen ? null : i)}
                    >
                      <span>{item.q}</span>
                      <span className={`chevron ${isOpen ? "open" : ""}`} aria-hidden="true">
                        +
                      </span>
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        className="faq-panel"
                        initial={reduce ? false : { height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={reduce ? undefined : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <p>{item.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </FadeUp>
            );
          })}
        </div>
      </div>
    </section>
  );
}
