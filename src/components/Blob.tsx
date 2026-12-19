// Decorative blob shape. Purely visual, hidden from screen readers.
// Save as src/components/Blob.tsx

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

type BlobProps = {
  color: "blush" | "blush-light" | "sage" | "sage-light" | "lavender";
  // Position and size classes from index.css, e.g. "blob-hero-a".
  className?: string;
  // How far (in px) the blob drifts as the user scrolls. Use 10 to 20 for a light effect.
  parallax?: number;
};

export default function Blob({ color, className = "", parallax = 0 }: BlobProps) {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();

  // Map scroll distance (0 to 1000px) to a small vertical offset.
  // With reduced motion on, the offset stays at zero.
  const y = useTransform(scrollY, [0, 1000], [0, reduce ? 0 : parallax]);

  return (
    <motion.div className={`blob-wrap ${className}`} style={{ y }} aria-hidden="true">
      <div className={`blob blob-${color}`} />
    </motion.div>
  );
}
