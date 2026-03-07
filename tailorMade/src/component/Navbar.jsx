import { useState } from "react";
import styles from "./Navbar.module.css";

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className={styles.nav}>
      <div className={styles.logo}>Swapneri</div>

      {/* Desktop nav links */}
      <ul className={styles.navLinks}>
        {["HOME", "SHOP", "ABOUT", "CONTACT"].map((item) => (
          <li key={item}>
            <a href="#">{item}</a>
          </li>
        ))}
      </ul>

      {/* Desktop buttons */}
      <div className={styles.navBtns}>
        <button className={styles.login}>Login</button>
        <button className={styles.register}>Register</button>
      </div>

      {/* Hamburger button — only visible on mobile */}
      <button
        className={`${styles.hamburger} ${open ? styles.open : ""}`}
        onClick={() => setOpen(!open)}
        aria-label="Toggle menu"
      >
        <span />
        <span />
        <span />
      </button>

      {/* Mobile drawer */}
      <div className={`${styles.mobileMenu} ${open ? styles.open : ""}`}>
        {["HOME", "SHOP", "ABOUT", "CONTACT"].map((item) => (
          <a href="#" key={item}>
            {item}
          </a>
        ))}
        <div className={styles.mobileBtns}>
          <button className={styles.login}>Login</button>
          <button className={styles.register}>Register</button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;