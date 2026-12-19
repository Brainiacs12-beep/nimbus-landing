// Step 8: Testimonials as soft quote cards.
// Save as src/components/Testimonials.tsx

import { testimonials } from "../data";
import Blob from "./Blob";
import FadeUp from "./FadeUp";

// Avatar colours cycle through blush, sage and lavender.
const avatarClasses = ["avatar-blush", "avatar-sage", "avatar-lavender"];

// "Priya Sharma" becomes "PS".
function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export default function Testimonials() {
  return (
    <section className="section" id="stories">
      <Blob color="blush-light" className="testimonials-blob-a" parallax={12} />
      <Blob color="sage-light" className="testimonials-blob-b" parallax={14} />

      <div className="container testimonials-inner">
        <FadeUp>
          <span className="eyebrow">Stories</span>
          <h2 className="section-title">
            Kind words from <em>real</em> people.
          </h2>
        </FadeUp>

        <div className="testimonial-grid">
          {testimonials.map((t, i) => (
            <FadeUp key={t.name} delay={i * 0.1}>
              <figure className="card testimonial">
                <blockquote>“{t.quote}”</blockquote>
                <figcaption>
                  <span
                    className={`testimonial-avatar ${avatarClasses[i % avatarClasses.length]}`}
                    aria-hidden="true"
                  >
                    {initials(t.name)}
                  </span>
                  <span>
                    <strong className="testimonial-name">{t.name}</strong>
                    <span className="testimonial-role">{t.role}</span>
                  </span>
                </figcaption>
              </figure>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
