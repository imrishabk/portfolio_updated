import { useState, type ReactNode } from "react";
import "./Navbar.css";

type NavbarProps = {
  children?: ReactNode
  navItems: Record<string, string>;
};

function Navbar({ children, navItems }: NavbarProps) {
  const [isOpen, setOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-logo">
          {children}
        </div>
        <button
          type="button"
          className={`navbar-toggle ${isOpen ? "active" : ""}`}
          onClick={() => setOpen(!isOpen)}
          aria-label="Toggle menu"
          aria-expanded={isOpen}
        >
          &#9776;
        </button>
        <ul className={`navbar-links ${isOpen ? "active" : ""}`}>
          {Object.entries(navItems).map(([label, href]) => (
            <li key={href}>
              <a
                href={href}
                className="navbar-link"
                onClick={() => setOpen(false)}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}

function DefaultNav() {
  const navItems: Record<string, string> = {
    Home: "/",
    Resume: "/resume.pdf"
  };

  return (
    <Navbar navItems={navItems}>
      <a href="https://github.com/imrishabk" target="_blank" rel="noreferrer">
        Rishab Karki
      </a>
    </Navbar>
  )
}
export { DefaultNav }
export default Navbar;
