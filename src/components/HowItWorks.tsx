// Step 6: How it works, three soft steps joined by a dotted line.
// Save as src/components/HowItWorks.tsx

import { steps } from "../data";
import Blob from "./Blob";
import FadeUp from "./FadeUp";

// Each step's circle uses one of the soft colours.
const nodeClasses = ["step-node-blush", "step-node-sage", "step-node-lavender"];

export default function HowItWorks() {
  return (
    <section className="section section-sage" id="how">
      <Blob color="blush-light" className="how-blob-a" parallax={12} />
      <Blob color="lavender" className="how-blob-b" parallax={16} />

      <div className="container how-inner">
        <FadeUp>
          <span className="eyebrow">How it works</span>
          <h2 className="section-title">
            Up and running in <em>three</em> small steps.
          </h2>
        </FadeUp>

        {/* The ordered list gives screen readers the step order. */}
        <ol className="steps">
          {steps.map((step, i) => (
            <FadeUp key={step.title} delay={i * 0.15}>
              <li className="card step">
                <div className={`step-node ${nodeClasses[i % nodeClasses.length]}`} aria-hidden="true">
                  {i + 1}
                </div>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </li>
            </FadeUp>
          ))}
        </ol>
      </div>
    </section>
  );
}
