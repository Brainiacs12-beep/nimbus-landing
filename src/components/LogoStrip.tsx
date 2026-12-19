// Step 5: Logo strip shown as soft rounded chips.
// Save as src/components/LogoStrip.tsx

import { logos } from "../data";
import FadeUp from "./FadeUp";

export default function LogoStrip() {
  return (
    <section className="logo-strip" aria-label="Customers">
      <div className="container">
        <FadeUp>
          <p className="logo-caption">Trusted by teams like these</p>
          <ul className="logo-list">
            {logos.map((name) => (
              <li key={name} className="logo-chip">
                {name}
              </li>
            ))}
          </ul>
        </FadeUp>
      </div>
    </section>
  );
}
