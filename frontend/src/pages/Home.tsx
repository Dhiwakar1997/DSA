import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Home.css";

const EMAIL = "iamdhiwakar@gmail.com";
const GITHUB = "https://github.com/Dhiwakar1997";
const LINKEDIN = "https://www.linkedin.com/in/dhiwakar-nagarajan/";
const TRUSSEL = "https://dhiwakar1997.github.io/trussel-ide/";

const nodes = {
  me: {
    title: "Dhiwakar",
    sub: "the gateway",
    text: "Senior Software Engineer at Stryker. GenAI, Python backends, and designing before building.",
  },
  stryker: {
    title: "Stryker",
    sub: "day job",
    text: "Day job. Next up: Rep Ready, an AI-powered application for medical reps. Also a RAG assistant, an Azure migration and automation.",
  },
  trussel: {
    title: "Trussel",
    sub: "side project",
    text: "Personal side project. Design-first IDE forked from VS Code. Beta for macOS, Windows and Linux.",
  },
  rmb: {
    title: "ReadMyBook",
    sub: "concluded",
    text: "Proof of concept, 2025 to April 2026. RAG, LangGraph and offline text-to-speech.",
  },
  earlier: {
    title: "Earlier",
    sub: "HCL, Kissflow",
    text: "HCL Technologies (Django), then Kissflow (analytics backend and reporting).",
  },
};
type NodeKey = keyof typeof nodes;

const jobs = [
  {
    title: "Web ordering on Azure",
    text: "Moving a web ordering platform from on-premises to Azure.",
    tags: ["Azure", "Redis", "Blob Storage"],
  },
  {
    title: "RAG assistant",
    text: "Search and question answering over internal project data.",
    tags: ["RAG", "Azure DevOps", "SharePoint"],
  },
  {
    title: "Automation & mobile",
    text: "UiPath automation, reporting tools and a .NET MAUI barcode scanner app.",
    tags: ["UiPath", ".NET MAUI"],
  },
];

const journey = [
  ["Sep 2026 – now", "Senior Software Engineer", "Stryker", "RAG assistant over internal project data, a web ordering platform moving to Azure, automation and a .NET MAUI barcode scanner app. Next up: Rep Ready."],
  ["Jun 2024 – Sep 2026", "Software Engineer", "Stryker", "Rookie of the Year 2025, Techathon winner, Ideathon 2nd runner-up and 3+ Spot Awards."],
  ["Jun 2023 – Jun 2024", "Software Engineer Intern", "Stryker", "Where I started at Stryker, before converting to full-time."],
  ["2022 – 2024", "M.Tech, AI & ML", "VIT Vellore", "Computer Science, between Kissflow and Stryker."],
  ["Apr 2021 – Apr 2022", "Backend Engineer", "Kissflow", "Built the analytics platform backend and its reporting module. This is where low-level design clicked."],
  ["Sep 2019 – Jul 2020", "Software Engineer", "HCL Technologies", "Built an internal communication web app with Django."],
  ["2015 – 2019", "B.E., Electrical and Electronics", "R.M.D Engineering College", "Chennai."],
];

const skills = [
  ["GenAI & LLM", ["RAG", "Agentic workflows", "MCP servers", "LangChain", "LangGraph", "Reranking", "RAG evaluation", "LLM fine-tuning"]],
  ["Backend", ["Python", "FastAPI", "Flask", "Django", "TypeScript", "C# / .NET"]],
  ["Data & ML", ["MongoDB", "Neo4j", "PostgreSQL", "Snowflake", "PySpark", "PyTorch", "scikit-learn"]],
  ["Cloud & DevOps", ["Azure", "Docker", "Kubernetes", "Jenkins", "Git", "CI/CD"]],
  ["Frontend & automation", ["React", "UiPath", "Power Platform", "Selenium"]],
] as const;

const commands = {
  whoami: "Dhiwakar Nagarajan, Senior Software Engineer",
  awards: "Rookie of the Year 2025\nTechathon winner\nIdeathon 2nd runner-up\n3+ Spot Awards",
  now: "Senior Software Engineer at Stryker\nNext at work: Rep Ready\nSide project: Trussel (beta)",
};
type Command = keyof typeof commands;

const Tags: React.FC<{ items: readonly string[] }> = ({ items }) => (
  <div className="pf-tags">
    {items.map((item) => (
      <span key={item}>{item}</span>
    ))}
  </div>
);

const Home: React.FC = () => {
  const [node, setNode] = useState<NodeKey>("me");
  const [open, setOpen] = useState<string[]>([skills[0][0]]);
  const [command, setCommand] = useState<Command>("whoami");
  const [copyLabel, setCopyLabel] = useState("Copy address");

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopyLabel("Copied");
    } catch {
      setCopyLabel("Select the address to copy");
    }
  };

  const toggle = (name: string) =>
    setOpen((current) =>
      current.includes(name)
        ? current.filter((n) => n !== name)
        : [...current, name]
    );

  const nodeButton = (key: NodeKey) => (
    <button
      type="button"
      className="pf-node"
      aria-pressed={node === key}
      onClick={() => setNode(key)}
    >
      <strong>{nodes[key].title}</strong>
      {nodes[key].sub}
    </button>
  );
  const arrow = (
    <span className="pf-arrow" aria-hidden="true">
      →
    </span>
  );

  return (
    <div className="pf">
      <header className="pf-wrap pf-hero">
        <div className="pf-hero-text">
          <div className="pf-label">Senior Software Engineer · Chennai / Gurgaon</div>
          <h1>
            I draw the blueprint
            <br />
            before the code.
          </h1>
          <p>
            I'm a Senior Software Engineer at Stryker with 5+ years across Python
            backends, data engineering and automation. I build GenAI systems at
            work, and developer tools on my own time.
          </p>
          <div className="pf-row">
            <Link className="pf-btn pf-btn-solid" to="/#work">
              See my work
            </Link>
            <Link className="pf-btn" to="/#contact">
              Contact me
            </Link>
          </div>
          <div className="pf-mono">
            Email: <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </div>
          <div className="pf-hand">psst — there's a little terminal at the bottom ↓</div>
        </div>
        <div className="pf-hero-side">
          <div className="pf-hand pf-right">Rookie of the Year 2025 ↘</div>
          <div className="pf-photo">
            <img src="/img/myImage.jpeg" alt="Dhiwakar Nagarajan" />
            <div className="pf-hand">Dhiwakar, Senior Software Engineer @ Stryker</div>
          </div>
          <div className="pf-ticket">
            <div className="pf-mono">M.TECH · 2022–2024</div>
            <strong>VIT Vellore</strong>
            <div className="pf-mono">Computer Science, AI &amp; ML</div>
          </div>
        </div>
      </header>

      <section className="pf-system">
        <div className="pf-wrap">
          <div className="pf-label">Live system · click a box</div>
          <h2>My career, drawn as architecture.</h2>
          <div className="pf-diagram">
            <div className="pf-visitor">you, the visitor</div>
            {arrow}
            {nodeButton("me")}
            {arrow}
            <div className="pf-stack">
              {nodeButton("stryker")}
              {nodeButton("trussel")}
              {nodeButton("rmb")}
            </div>
            {arrow}
            {nodeButton("earlier")}
          </div>
          <div className="pf-detail" aria-live="polite">
            <span>{nodes[node].title.toLowerCase()}</span>
            <br />
            {nodes[node].text}
          </div>
        </div>
      </section>

      <section id="work" className="pf-wrap pf-section">
        <div className="pf-label">Professional work</div>
        <h2>What I do at Stryker.</h2>
        <div className="pf-card pf-tint">
          <div className="pf-label">At Stryker · upcoming</div>
          <h3 className="pf-big">Rep Ready</h3>
          <p>
            An AI-powered application to help medical reps. Reps will be able to
            chat with AI and get more information about Stryker products.
          </p>
          <Tags items={["AI assistant", "Product knowledge", "Medical reps"]} />
        </div>
        <div className="pf-grid">
          {jobs.map((job) => (
            <div className="pf-card" key={job.title}>
              <div className="pf-label">At Stryker</div>
              <h3>{job.title}</h3>
              <p>{job.text}</p>
              <Tags items={job.tags} />
            </div>
          ))}
        </div>
      </section>

      <section id="projects" className="pf-wrap pf-section pf-flush">
        <div className="pf-label">Outside work</div>
        <h2>Personal projects.</h2>
        <div className="pf-card pf-trussel">
          <div>
            <div className="pf-label">Personal project · beta</div>
            <h3>Trussel</h3>
            <p>
              An IDE forked from VS Code. It reads a whole repository into a graph
              of modules, classes and calls, lays it out as an architecture, and
              hands that graph to Eda, Claude Code and Codex.
            </p>
            <ul>
              <li>Design the change in the architecture view before agents build it</li>
              <li>Runs its own local MCP server</li>
              <li>Python, Java, TypeScript, JavaScript and React</li>
              <li>Beta for macOS, Windows and Linux</li>
            </ul>
            <Tags items={["TypeScript", "Electron", "MCP", "CLDK"]} />
            <a className="pf-btn" href={TRUSSEL} target="_blank" rel="noopener noreferrer">
              Explore Trussel
            </a>
          </div>
          <div className="pf-flow">
            <span>repository</span>
            <i aria-hidden="true">↓</i>
            <span>architecture graph</span>
            <i aria-hidden="true">↓</i>
            <span className="pf-flow-mark">your design</span>
            <i aria-hidden="true">↓</i>
            <span>agents implement</span>
          </div>
        </div>
        <div className="pf-grid">
          <div className="pf-card">
            <div className="pf-label">2025 – April 2026</div>
            <h3>ReadMyBook</h3>
            <p>
              A proof-of-concept mobile PDF reader: any document becomes an
              audiobook, with a RAG chat over the book. It taught me RAG in depth,
              LangGraph and state setup.
            </p>
            <Tags items={["RAG", "LangGraph", "Hybrid retrieval", "Offline TTS"]} />
          </div>
          <div className="pf-card">
            <div className="pf-label">Playground</div>
            <h3>DSA visualizers</h3>
            <p>
              Interactive doubly linked list and binary search tree, with a React
              front end and a Python Flask backend.
            </p>
            <Tags items={["React", "TypeScript", "Flask"]} />
            <div className="pf-row">
              <Link to="/linkedlist">Linked list demo</Link>
              <Link to="/bst">Tree demo</Link>
              <Link to="/projects">All projects</Link>
            </div>
          </div>
        </div>
      </section>

      <section id="journey" className="pf-journey">
        <div className="pf-wrap">
          <div className="pf-label">Journey · newest first</div>
          <h2>How I got here.</h2>
          {journey.map(([date, role, where, text]) => (
            <div className="pf-commit" key={date}>
              <div className="pf-mono pf-date">{date}</div>
              <div>
                <h3>
                  {role} <span>@ {where}</span>
                </h3>
                <p>{text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="skills" className="pf-wrap pf-section">
        <div className="pf-label">Skills · open a drawer</div>
        <h2>What's in my toolbox.</h2>
        {skills.map(([name, items]) => (
          <div className="pf-drawer" key={name}>
            <button type="button" aria-expanded={open.includes(name)} onClick={() => toggle(name)}>
              <span>{name}</span>
              <span aria-hidden="true">{open.includes(name) ? "−" : "+"}</span>
            </button>
            {open.includes(name) && <Tags items={items} />}
          </div>
        ))}
      </section>

      <section id="offduty" className="pf-off">
        <div className="pf-wrap">
          <div className="pf-label">Off duty</div>
          <h2>When the laptop closes, the singing starts.</h2>
          <div className="pf-grid">
            <div className="pf-hobby">
              <strong>Singing</strong>
              <p>I love to sing and express myself through music.</p>
            </div>
            <div className="pf-hobby">
              <strong>Tamil poems</strong>
              <p>I write poems in Tamil that capture emotions and stories.</p>
            </div>
            <div className="pf-hobby">
              <strong>Badminton</strong>
              <p>For fun and fitness, with long walks to clear my head.</p>
            </div>
          </div>
          <p className="pf-more">
            <Link to="/about">More about me</Link>
          </p>
        </div>
      </section>

      <footer id="contact" className="pf-wrap pf-section">
        <div className="pf-terminal">
          <div className="pf-prompt">dhiwakar@portfolio : run a command</div>
          <div className="pf-row">
            {(Object.keys(commands) as Command[]).map((name) => (
              <button type="button" key={name} onClick={() => setCommand(name)}>
                {name}
              </button>
            ))}
          </div>
          <div className="pf-output" aria-live="polite">
            {`> ${command}\n${commands[command]}`}
          </div>
        </div>
        <div className="pf-label">Contact</div>
        <h2>Let's talk.</h2>
        <p>Questions about GenAI systems, backend design or Trussel are welcome.</p>
        <div className="pf-card pf-email">
          <span>{EMAIL}</span>
          <button type="button" className="pf-btn pf-btn-mark" onClick={copyEmail}>
            {copyLabel}
          </button>
          <a className="pf-btn pf-btn-solid" href={`mailto:${EMAIL}`}>
            Email me
          </a>
        </div>
        <div className="pf-row">
          <a className="pf-btn" href={GITHUB} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a className="pf-btn" href={LINKEDIN} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
        </div>
      </footer>
    </div>
  );
};

export default Home;
