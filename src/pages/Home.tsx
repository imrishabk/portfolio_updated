import { useEffect } from "react";
import Navbar from "../components/Navbar";
import "./Home.css";
import Contact from "../components/Contact";
import Button from "../components/Button";

const interests = [
  "Backend development",
  "Linux",
  "Artificial Intelligence",
  "Cybersecurity",
  "System programming",
];

const skills: { label: string; items: string[] }[] = [
  {
    label: "Programming languages",
    items: ["Go", "Python", "TypeScript", "C/C++", "Rust"],
  },
  {
    label: "Backend",
    items: ["GoFiber", "Express", "FastAPI", "Django"],
  },
  {
    label: "Databases",
    items: ["PostgreSQL", "MySQL", "Redis", "MongoDB"],
  },
  {
    label: "Version control",
    items: ["Git", "GitHub", "Codeberg"],
  },
  {
    label: "DevOps and infrastructure",
    items: ["Docker", "Linux", "Bare-metal servers", "Nginx"],
  },
];

function Home() {
  const navItems: Record<string, string> = {
    Resume: "/resume.pdf",
  };

  useEffect(() => {
    document.title = "Rishab Karki - Home";
  }, []);

  return (
    <div className="home">
      <Navbar navItems={navItems}>
        <a href="https://github.com/imrishabk" target="_blank" rel="noreferrer">
          imrishabk
        </a>
      </Navbar>

      <main className="home-inner">
        <header className="hero">
          <h1 className="hero-name">
            <span>Rishab</span>
            <span className="hero-name-last">Karki</span>
          </h1>
          <div className="hero-rule" aria-hidden="true" />
          <p className="hero-lede">
            Computer science undergraduate. I build backend systems and study
            how machines work, from the kernel up.
            <span className="cursor" aria-hidden="true" />
          </p>
          <div className="hero-actions">
            <Button
              onClick={() => {
                window.location.href = "mailto:rishabkarki78@gmail.com";
              }}
            >
              Contact me
            </Button>
            <Contact />
          </div>
        </header>

        <div className="content">
          <section className="section" aria-labelledby="about-title">
            <h2 className="section-title" id="about-title">
              About me
            </h2>
            <p>
              I'm <strong>Rishab Karki</strong>. I'm an undergraduate computer
              science student who likes the parts of software that sit close to
              the machine: servers, operating systems and the tools that run
              them. I learn best by building things and taking them apart.
            </p>
          </section>

          <section className="section" aria-labelledby="interests-title">
            <h2 className="section-title" id="interests-title">
              Areas of interest
            </h2>
            <ul className="interest-list">
              {interests.map((item) => (
                <li className="interest-item" key={item}>
                  {item}
                </li>
              ))}
            </ul>
          </section>

          <section className="section" aria-labelledby="skills-title">
            <h2 className="section-title" id="skills-title">
              Technical skills
            </h2>
            <dl className="stack-list">
              {skills.map(({ label, items }) => (
                <div className="stack-row" key={label}>
                  <dt className="stack-label">{label}</dt>
                  <dd className="stack-items">{items.join(", ")}</dd>
                </div>
              ))}
            </dl>
          </section>
        </div>
      </main>

      <footer className="home-footer">
        <p>Built and maintained by Rishab Karki. © 2026.</p>
      </footer>
    </div>
  );
}

export default Home;
