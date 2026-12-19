// Step 3: Sticky navbar with desktop links and a mobile menu.
// Save as src/components/Navbar.tsx (create the components folder if needed).

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { navLinks } from "../data";

export default function Navbar() {
  // open = is the mobile menu visible?
  const [open, setOpen] = useState(false);

  // Close the mobile menu when the user presses Escape.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    // Cleanup: remove the listener when the component is removed from the page.
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="navbar">
      <div className="container nav-inner">
        <a href="#top" className="brand" aria-label="Nimbus home">
          Nimbus
        </a>

        {/* Desktop links. CSS hides this on phones. */}
        <nav className="nav-links" aria-label="Main">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <a href="#pricing" className="btn btn-primary btn-sm desktop-only">
            Start free
          </a>

          {/* Mobile menu button. aria-expanded tells screen readers whether the menu is open. */}
          <button
            type="button"
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <span aria-hidden="true">{open ? "✕" : "☰"}</span>
          </button>
        </div>
      </div>

      {/* AnimatePresence lets the menu animate out before it is removed. */}
      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            className="mobile-menu"
            aria-label="Mobile"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <div className="container mobile-menu-inner">
              {navLinks.map((link) => (
                // Close the menu after a link is tapped so the user sees the section.
                <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
                  {link.label}
                </a>
              ))}
              <a href="#pricing" className="btn btn-primary" onClick={() => setOpen(false)}>
                Start free
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
