// Step 9: Signup panel with a validated email form.
// Save as src/components/SignupCTA.tsx

import { useState } from "react";
import type { FormEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Blob from "./Blob";
import FadeUp from "./FadeUp";

type Status = "idle" | "loading" | "success" | "error";

// A simple check that the email has text, an @, a domain and a dot.
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Stand-in for a real API call. Replace the body with fetch() to your backend.
// Emails containing "fail" trigger the error state, so you can test it.
function subscribe(email: string): Promise<void> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (email.includes("fail")) reject(new Error("Network error"));
      else resolve();
    }, 900);
  });
}

export default function SignupCTA() {
  const reduce = useReducedMotion();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const trimmed = email.trim();

    // Validate before sending anything.
    if (!EMAIL_PATTERN.test(trimmed)) {
      setStatus("error");
      setMessage("That email doesn't look quite right. Try something like name@company.com.");
      return;
    }

    setStatus("loading");
    setMessage("");

    try {
      await subscribe(trimmed);
      setStatus("success");
      setMessage("Lovely, you're on the list. Check your inbox for a welcome note.");
      setEmail("");
    } catch {
      setStatus("error");
      setMessage("Something went wrong on our side. Please try again in a moment.");
    }
  }

  const isLoading = status === "loading";
  const isInvalid = status === "error";

  return (
    <section className="section signup-section" id="signup">
      <Blob color="lavender" className="signup-blob-a" parallax={14} />
      <Blob color="sage" className="signup-blob-b" parallax={10} />

      <div className="container signup-inner">
        <FadeUp>
          <div className="signup-panel">
            <h2 className="signup-title">
              Ready to take it <em>slow</em>, and still get things done?
            </h2>
            <p className="signup-sub">Start free today. No credit card needed.</p>

            <form className="signup-form" onSubmit={handleSubmit} noValidate>
              <label htmlFor="email" className="visually-hidden">
                Work email
              </label>
              <input
                id="email"
                type="email"
                name="email"
                placeholder="name@company.com"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                aria-invalid={isInvalid}
                aria-describedby="email-feedback"
                disabled={isLoading}
                className={isInvalid ? "input-error" : ""}
              />
              <motion.button
                type="submit"
                className="btn btn-primary signup-button"
                disabled={isLoading}
                whileHover={reduce || isLoading ? undefined : { scale: 1.04 }}
                whileTap={reduce || isLoading ? undefined : { scale: 0.97 }}
                transition={{ type: "spring", stiffness: 300, damping: 18 }}
              >
                {isLoading ? "Sending..." : "Get started"}
              </motion.button>
            </form>

            {/* aria-live announces the message to screen readers when it changes. */}
            <div id="email-feedback" className="form-feedback" aria-live="polite">
              <AnimatePresence mode="wait">
                {message && (
                  <motion.p
                    key={message}
                    role={status === "error" ? "alert" : "status"}
                    className={status === "error" ? "feedback feedback-error" : "feedback feedback-success"}
                    initial={reduce ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25 }}
                  >
                    {message}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
