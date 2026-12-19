// Step 10: Footer in the soft style.
// Save as src/components/Footer.tsx

import { navLinks } from "../data";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand-block">
          <span className="footer-brand">Nimbus</span>
          <p className="footer-tagline">Work that feels a little lighter.</p>
          <span className="handwritten footer-note">made with care</span>
        </div>

        {/* Footer navigation: the same links as the navbar. */}
        <nav className="footer-nav" aria-label="Footer">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
      </div>

      <div className="container">
        <p className="footer-copy">
          © {new Date().getFullYear()} Nimbus. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
