// Step 5 (updated): Features grid in the Aesthetic Soft style. The squiggle is removed.
// Save as src/components/Features.tsx

import { motion, useReducedMotion } from "framer-motion";
import { features } from "../data";
import Blob from "./Blob";
import FadeUp from "./FadeUp";

// Icon colours cycle through blush, sage and lavender.
const iconClasses = ["feature-icon-blush", "feature-icon-sage", "feature-icon-lavender"];

const springHover = { type: "spring" as const, stiffness: 260, damping: 20 };

export default function Features() {
  const reduce = useReducedMotion();

  return (
    <section className="section section-cream" id="features">
      {/* Soft background blobs, behind the content. */}
      <Blob color="lavender" className="features-blob-a" parallax={14} />
      <Blob color="blush-light" className="features-blob-b" parallax={10} />

      <div className="container features-inner">
        <FadeUp>
          <span className="eyebrow">Features</span>
          <h2 className="section-title">
            Everything you need, <em>nothing</em> you don't.
          </h2>
          <p className="section-sub">
            A few tools that work together, so your week feels lighter.
          </p>
        </FadeUp>

        <div className="feature-grid">
          {features.map((f, i) => (
            <FadeUp key={f.title} delay={(i % 3) * 0.1}>
              <motion.article
                className="card feature-card"
                // Lifts 8px with a soft spring when hovered.
                whileHover={reduce ? undefined : { y: -8 }}
                transition={springHover}
              >
                <div className={`feature-icon ${iconClasses[i % iconClasses.length]}`}>
                  {String(i + 1).padStart(2, "0")}
                </div>
                <h3>{f.title}</h3>
                <p>{f.body}</p>
              </motion.article>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
