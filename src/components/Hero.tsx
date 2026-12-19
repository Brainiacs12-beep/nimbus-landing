// Aesthetic Soft hero: soft blobs, italic serif headline, handwritten note.
// Save as src/components/Hero.tsx

import { motion, useReducedMotion } from "framer-motion";
import Blob from "./Blob";

// Words in the headline. "emphasis" marks the italic word with the blush highlight.
const headlineWords = [
  { text: "Work" },
  { text: "that" },
  { text: "feels" },
  { text: "a" },
  { text: "little" },
  { text: "lighter.", emphasis: true },
];

const stats = [
  { label: "Revenue", value: "$48.2k", change: "+12%", width: "72%" },
  { label: "Active users", value: "3,904", change: "+8%", width: "58%" },
  { label: "Conversion", value: "4.6%", change: "+0.9%", width: "40%" },
];

// A slow, soft ease for all entrance motion.
const softEase = [0.22, 1, 0.36, 1] as const;

// Soft springy hover, used for buttons: grow slightly and settle back.
const springHover = { type: "spring" as const, stiffness: 300, damping: 18 };

export default function Hero() {
  const reduce = useReducedMotion();

  return (
    <section className="hero" id="top">
      {/* Decorative blobs. They sit behind the content and drift slightly on scroll. */}
      <Blob color="blush-light" className="blob-hero-a" parallax={18} />
      <Blob color="sage-light" className="blob-hero-b" parallax={12} />
      <Blob color="lavender" className="blob-hero-c" parallax={20} />

      <div className="container hero-grid">
        <div className="hero-copy">
          <motion.span
            className="pill pill-sage hero-pill"
            initial={reduce ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: softEase }}
          >
            New: automations are here
          </motion.span>

          {/* Words animate in one by one. aria-label gives screen readers the full sentence. */}
          <h1 className="hero-title" aria-label="Work that feels a little lighter.">
            {headlineWords.map((word, i) => (
              <motion.span
                key={word.text}
                aria-hidden="true"
                className={word.emphasis ? "word word-accent" : "word"}
                initial={reduce ? false : { opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 + i * 0.12, duration: 0.9, ease: softEase }}
              >
                {word.text}
                {i < headlineWords.length - 1 ? " " : ""}
              </motion.span>
            ))}
          </h1>

          <motion.p
            className="hero-sub"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9, duration: 0.9, ease: softEase }}
          >
            Nimbus keeps your analytics, team and automations in one gentle, tidy place. Less
            switching between tabs, more time for the work you care about.
          </motion.p>

          <motion.div
            className="hero-actions"
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.05, duration: 0.8, ease: softEase }}
          >
            <motion.a
              href="#pricing"
              className="btn btn-primary"
              whileHover={reduce ? undefined : { scale: 1.04 }}
              whileTap={reduce ? undefined : { scale: 0.97 }}
              transition={springHover}
            >
              Start your free trial
            </motion.a>
            <motion.a
              href="#how"
              className="btn btn-ghost"
              whileHover={reduce ? undefined : { scale: 1.04 }}
              whileTap={reduce ? undefined : { scale: 0.97 }}
              transition={springHover}
            >
              See how it works
            </motion.a>
          </motion.div>

          <motion.div
            className="hero-note"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.4, duration: 0.9 }}
          >
            <span className="handwritten">no card needed, promise</span>
          </motion.div>

          <motion.p
            className="hero-meta"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5, duration: 0.8 }}
          >
            Free Starter plan <span aria-hidden="true">·</span> Cancel anytime
          </motion.p>
        </div>

        <div className="hero-visual">
          {/* Small hand-drawn star. Decorative only. */}
          <svg
            className="doodle doodle-star"
            viewBox="0 0 48 48"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M24 6 L28.5 18 L41 19 L31 27 L34.5 40 L24 33 L13.5 40 L17 27 L7 19 L19.5 18 Z"
              stroke="#5e4651"
              strokeWidth="1.8"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
          </svg>

          <motion.div
            className="hero-card"
            initial={reduce ? false : { opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 1, ease: softEase }}
          >
            {/* Gentle float. Stops when reduced motion is on. */}
            <motion.div
              animate={reduce ? undefined : { y: [0, -8, 0] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            >
              <div className="hero-card-top">
                <span className="live">
                  <motion.span
                    className="live-dot"
                    animate={reduce ? undefined : { scale: [1, 1.5, 1] }}
                    transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
                  />
                  Your week so far
                </span>
                <span className="hero-card-period">This week</span>
              </div>

              {stats.map((s, i) => (
                <div className="hero-stat" key={s.label}>
                  <div className="hero-stat-top">
                    <span>{s.label}</span>
                    <span className="hero-stat-change">{s.change}</span>
                  </div>
                  <div className="hero-stat-value">{s.value}</div>
                  <div className="bar-track">
                    <motion.div
                      className="bar-fill"
                      initial={reduce ? false : { width: 0 }}
                      animate={{ width: s.width }}
                      transition={{ delay: 1.2 + i * 0.15, duration: 1.2, ease: softEase }}
                    />
                  </div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            className="hero-badge"
            initial={reduce ? false : { opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.7, duration: 0.8, ease: softEase }}
          >
            <span className="hero-badge-number">+218</span>
            <span>new people today</span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
