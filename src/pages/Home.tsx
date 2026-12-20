import { useEffect } from "react";
import "./Home.css";

type Project = {
  name: string;
  stack: string;
  summary: string[];
  url: string;
  urlLabel: string;
  image: string;
  alt: string;
};

const projects: Project[] = [
  {
    name: "Community Forum",
    stack: "PHP, Invision Community, MySQL",
    summary: [
      "Custom tooling and extensions built on top of the Invision Community core to fit the community's needs.",
      "Serves 3,000+ registered users, with 60+ active members.",
    ],
    url: "https://forum.zombiesondrugs.com",
    urlLabel: "forum.zombiesondrugs.com",
    image: "/projects/forum.webp",
    alt: "Zombies on Drugs community forum profile page",
  },
  {
    name: "Community Shop",
    stack: "Laravel, React, Tailwind CSS, shadcn/ui",
    summary: [
      "Full-stack storefront with a Laravel backend and a React frontend built from shadcn/ui components.",
      "Includes an admin area for catalog, orders, redeem codes and timed VIP and admin grants.",
    ],
    url: "https://shop.zombiesondrugs.com",
    urlLabel: "shop.zombiesondrugs.com",
    image: "/projects/shop.webp",
    alt: "Shop admin page showing access and grants (player IDs blurred)",
  },
  {
    name: "Ban List Portal",
    stack: "Laravel, React, Tailwind CSS, shadcn/ui",
    summary: [
      "Public ban-management portal sharing the shop's stack and design system.",
      "Live statistics, 12-month ban activity chart, and filterable ban history.",
    ],
    url: "https://bans.zombiesondrugs.com",
    urlLabel: "bans.zombiesondrugs.com",
    image: "/projects/bans.webp",
    alt: "Ban list dashboard with statistics and activity chart",
  },
  {
    name: "Chimera",
    stack: "Go, Python, gRPC, PostgreSQL/pgvector, Astro",
    summary: [
      "Multi-agent research platform: document ingestion and RAG-grounded chat with citations, using a Go worker and a Python AI core over gRPC.",
      "Docker Compose deployment, GitHub Actions CI, Prometheus metrics and end-to-end request tracing.",
    ],
    url: "https://github.com/imrishabk/chimera",
    urlLabel: "github.com/imrishabk/chimera",
    image: "/projects/chimera.webp",
    alt: "Chimera chat interface answering from ingested documents",
  },
];

const skills: [string, string][] = [
  ["Languages", "Go, Python, TypeScript/JavaScript, C/C++, Rust, PHP, HTML, CSS, SQL"],
  ["Frameworks", "Laravel, React, Astro, Tailwind CSS, shadcn/ui"],
  ["Databases", "PostgreSQL, MySQL/MariaDB"],
  [
    "DevOps and SysAdmin",
    "Linux, Docker, Cloudflare Tunnel, bare-metal and VM deployment, Git/GitHub, GitHub Actions",
  ],
  ["Interests", "Reverse engineering, cybersecurity, applied AI"],
];

function Home() {
  useEffect(() => {
    document.title = "Rishab Karki";
  }, []);

  return (
    <div className="page">
      <header className="masthead">
        <h1>Rishab Karki</h1>
        <p>
          Kathmandu, Nepal
          <br />
          <a href="mailto:rishabkarki78@gmail.com">rishabkarki78@gmail.com</a>
          <br />
          <a href="https://github.com/imrishabk" target="_blank" rel="noreferrer">
            github.com/imrishabk
          </a>
        </p>
        <p>
          <a href="/resume.pdf">Download my resume (PDF)</a>
        </p>
      </header>

      <main>
        <section className="section" aria-labelledby="summary">
          <h2 id="summary">Summary</h2>
          <p>
            BSc CSIT student who runs production systems for a live gaming
            community of real users. I own the full lifecycle: managing bare-metal servers and VPSs, setting up and deploying applications behind Cloudflare Tunnel, migrating databases, and building the Laravel, React and Go
            services on top. I care about reliability, security and automation,
            and I'm drawn to reverse engineering and cybersecurity.
          </p>
        </section>

        <section className="section" aria-labelledby="experience">
          <h2 id="experience">Experience</h2>
          <div className="entry">
            <div className="entry-head">
              <h3>System Administrator and Developer (Vo1D)</h3>
              <span>2024 to present</span>
            </div>
            <p className="sub">Zombies on Drugs (ZoD) community, remote</p>
            <div>
              <ul>
                <li>
                  Sole sysadmin for the community's infrastructure: manage bare-metal servers and VPSs by hand, from initial setup and configuration to deploying applications and migrating between hosts, with no managed hosting.
                </li>
                <li>
                  Administer MariaDB/MySQL and PostgreSQL databases, including
                  server-to-server migrations.
                </li>
                <li>
                  Deploy and expose web apps securely through Cloudflare Tunnel,
                  with Git and GitHub as the default workflow.
                </li>
                <li>
                  Run and develop the community forum (3,000+ registered users,
                  60+ active), plus the shop and ban portal used daily by
                  players and staff.
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section className="section" aria-labelledby="projects">
          <h2 id="projects">Projects</h2>
          {projects.map((p) => (
            <article className="entry" key={p.name}>
              <div className="entry-head">
                <h3>{p.name}</h3>
                <a href={p.url} target="_blank" rel="noreferrer">
                  {p.urlLabel}
                </a>
              </div>
              <p className="sub">{p.stack}</p>
              <ul>
                {p.summary.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
              <img src={p.image} alt={p.alt} loading="lazy" />
            </article>
          ))}
        </section>

        <section className="section" aria-labelledby="education">
          <h2 id="education">Education</h2>
          <div className="entry">
            <div className="entry-head">
              <h3>BSc in Computer Science and Information Technology</h3>
              <span>2024 to present</span>
            </div>
            <p className="sub">Tribhuvan University, IOST, Kathmandu</p>
            <p>Currently in 3rd year, 5th semester.</p>
          </div>
        </section>

        <section className="section" aria-labelledby="skills">
          <h2 id="skills">Skills</h2>
          <ul className="skills">
            {skills.map(([label, items]) => (
              <li key={label}>
                <strong>{label}:</strong> {items}
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer>
        <p>
          Questions or work enquiries:{" "}
          <a href="mailto:rishabkarki78@gmail.com">rishabkarki78@gmail.com</a>
        </p>
      </footer>
    </div>
  );
}

export default Home;
