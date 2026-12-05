import React from "react";
import { Link } from "react-router-dom";

const Home: React.FC = () => {
  return (
    <div className="hero">
      <div className="hero-header">
        <div className="hero-avatar">
          <img src="/img/myImage.jpeg" alt="Dhiwakar" />
        </div>
        <div className="hero-text">
          <h1 className="hero-name">Dhiwakar Nagarajan</h1>
          <p className="hero-subtitle">
            Senior Software Engineer | GenAI & Python Backends
          </p>
        </div>
      </div>
      <p className="hero-description">
        Senior Software Engineer with 5+ years across Python backends, data
        engineering and automation, specializing in GenAI. I build retrieval
        pipelines, agentic workflows and MCP integrations, and I'm building
        Trussel, an IDE for design-first AI coding.
      </p>

      <div className="hero-buttons">
        <a
          href="https://dhiwakar1997.github.io/trussel-ide/"
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-primary"
        >
          Explore Trussel
        </a>
        <a
          href="https://github.com/Dhiwakar1997"
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-secondary"
        >
          <svg
            className="icon"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              fill="currentColor"
              d="M12 2C6.477 2 2 6.484 2 12.021c0 4.424 2.865 8.176 6.839 9.504.5.092.682-.217.682-.482 0-.237-.009-.866-.013-1.7-2.782.605-3.369-1.342-3.369-1.342-.454-1.154-1.11-1.461-1.11-1.461-.908-.62.069-.608.069-.608 1.004.071 1.532 1.032 1.532 1.032.892 1.53 2.341 1.088 2.91.833.091-.647.35-1.088.636-1.339-2.221-.253-4.555-1.114-4.555-4.957 0-1.095.39-1.99 1.029-2.691-.103-.253-.446-1.27.098-2.646 0 0 .84-.27 2.75 1.027A9.564 9.564 0 0 1 12 6.844c.85.004 1.705.115 2.504.337 1.909-1.297 2.748-1.027 2.748-1.027.546 1.376.202 2.393.1 2.646.64.7 1.028 1.596 1.028 2.69 0 3.852-2.337 4.701-4.566 4.95.359.31.678.921.678 1.856 0 1.339-.012 2.419-.012 2.749 0 .268.18.58.688.481A10.026 10.026 0 0 0 22 12.021C22 6.484 17.523 2 12 2z"
            />
          </svg>
          GitHub
        </a>
        <a
          href="https://www.linkedin.com/in/dhiwakar-nagarajan/"
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-secondary"
        >
          <svg
            className="icon"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              fill="currentColor"
              d="M4.984 3.5a2.25 2.25 0 1 0 0 4.5 2.25 2.25 0 0 0 0-4.5zM3 9h4v12H3V9zm7 0h3.838v1.64h.054c.534-.956 1.84-1.964 3.79-1.964 4.054 0 4.318 2.67 4.318 6.145V21h-4v-5.334c0-1.272-.023-2.908-1.772-2.908-1.774 0-2.046 1.387-2.046 2.816V21h-4V9z"
            />
          </svg>
          LinkedIn
        </a>
      </div>

      <div className="page-container" style={{ marginTop: "60px" }}>
        <h2 className="page-title">Skills & Expertise</h2>
        <div className="skills-grid">
          <div className="skill-category">
            <h3>GenAI & LLM</h3>
            <div className="skill-tags">
              <span className="skill-tag">RAG</span>
              <span className="skill-tag">Agentic workflows</span>
              <span className="skill-tag">MCP servers</span>
              <span className="skill-tag">LangChain</span>
              <span className="skill-tag">LangGraph</span>
              <span className="skill-tag">Hybrid retrieval</span>
              <span className="skill-tag">Reranking</span>
              <span className="skill-tag">RAG evaluation</span>
              <span className="skill-tag">LLM fine-tuning</span>
            </div>
          </div>

          <div className="skill-category">
            <h3>Backend & Data</h3>
            <div className="skill-tags">
              <span className="skill-tag">Python</span>
              <span className="skill-tag">FastAPI</span>
              <span className="skill-tag">Flask</span>
              <span className="skill-tag">Django</span>
              <span className="skill-tag">TypeScript</span>
              <span className="skill-tag">C# / .NET</span>
              <span className="skill-tag">MongoDB</span>
              <span className="skill-tag">Neo4j</span>
              <span className="skill-tag">PostgreSQL</span>
              <span className="skill-tag">Snowflake</span>
              <span className="skill-tag">PySpark</span>
            </div>
          </div>

          <div className="skill-category">
            <h3>Cloud, DevOps & Tools</h3>
            <div className="skill-tags">
              <span className="skill-tag">Azure</span>
              <span className="skill-tag">Docker</span>
              <span className="skill-tag">Kubernetes</span>
              <span className="skill-tag">Jenkins</span>
              <span className="skill-tag">Git</span>
              <span className="skill-tag">CI/CD</span>
              <span className="skill-tag">React</span>
              <span className="skill-tag">UiPath</span>
              <span className="skill-tag">Power Platform</span>
            </div>
          </div>
        </div>

        {/* Trussel Featured Project */}
        <div className="featured-project-section">
          <span className="featured-badge">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
            </svg>
            Featured Project
          </span>

          <div className="app-showcase-header">
            <div className="app-icon-container">
              <span className="app-icon">🧩</span>
            </div>
            <div className="app-info">
              <h3 className="app-title">Trussel</h3>
              <p className="app-tagline">
                An IDE forked from VS Code for design-first AI coding
              </p>
              <p className="app-description">
                See your codebase as an architecture, design changes there, and
                let coding agents implement them. Currently in beta.
              </p>
            </div>
          </div>

          <div className="app-features-grid">
            <div className="app-feature-card">
              <span className="feature-icon">🗺️</span>
              <h4 className="feature-title">Architecture Graph</h4>
              <p className="feature-description">
                Reads a whole repository into a graph of modules, classes and calls, laid out as an architecture.
              </p>
            </div>

            <div className="app-feature-card">
              <span className="feature-icon">✏️</span>
              <h4 className="feature-title">Design First</h4>
              <p className="feature-description">
                Change the design in the architecture view before agents build it.
              </p>
            </div>

            <div className="app-feature-card">
              <span className="feature-icon">🤖</span>
              <h4 className="feature-title">Agent Ready</h4>
              <p className="feature-description">
                Gives the graph to agents: Eda, Claude Code and Codex.
              </p>
            </div>

            <div className="app-feature-card">
              <span className="feature-icon">🔌</span>
              <h4 className="feature-title">Local MCP Server</h4>
              <p className="feature-description">
                Runs its own MCP server on your machine.
              </p>
            </div>

            <div className="app-feature-card">
              <span className="feature-icon">🌐</span>
              <h4 className="feature-title">Languages</h4>
              <p className="feature-description">
                Python, Java, TypeScript, JavaScript and React.
              </p>
            </div>

            <div className="app-feature-card">
              <span className="feature-icon">💻</span>
              <h4 className="feature-title">Cross Platform</h4>
              <p className="feature-description">
                Beta available for macOS, Windows and Linux.
              </p>
            </div>
          </div>

          <div className="app-cta-section">
            <a
              href="https://dhiwakar1997.github.io/trussel-ide/"
              target="_blank"
              rel="noopener noreferrer"
              className="app-cta-button"
            >
              Explore Trussel
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      <div className="page-container" style={{ marginTop: "40px" }}>
        <h2 className="page-title">Data Structures</h2>
        <div className="projects-grid home-data-structures">
          <Link to="/linkedlist" className="project-card clickable-card">
            <h3>🔗 Doubly Linked List</h3>
            <p>
              Interactive linked list with basic operations and visualization.
            </p>
            <span className="project-link">Try Demo →</span>
          </Link>

          <Link to="/bst" className="project-card clickable-card">
            <h3>🌳 Binary Search Tree</h3>
            <p>BST operations and traversals visualization.</p>
            <span className="project-link">Try Demo →</span>
          </Link>

          <div className="project-card clickable-card coming-soon">
            <h3>🔍 Sorting Algorithms</h3>
            <p>Visualize and compare sorting algorithms.</p>
            <span className="project-link">Coming Soon</span>
          </div>

          <div className="project-card clickable-card coming-soon">
            <h3>📊 Graph Algorithms</h3>
            <p>Pathfinding and traversal in graphs.</p>
            <span className="project-link">Coming Soon</span>
          </div>

          <div className="project-card clickable-card coming-soon">
            <h3>🏔️ Heap</h3>
            <p>Priority queue with heap operations.</p>
            <span className="project-link">Coming Soon</span>
          </div>

          <div className="project-card clickable-card coming-soon">
            <h3>🗂️ Hash Table</h3>
            <p>Hashing and collision resolution strategies.</p>
            <span className="project-link">Coming Soon</span>
          </div>
        </div>
      </div>

      <div className="page-container" style={{ marginTop: "40px" }}>
        <h2 className="page-title">Work Experience</h2>
        <div className="experience-grid">
          <div className="experience-card">
            <div className="experience-header">
              <h3>Senior Software Engineer</h3>
              <span className="experience-company">Stryker</span>
              <span className="experience-duration">June 2023 - Present</span>
            </div>
            <p className="experience-location">Gurugram, Haryana, India</p>
            <p className="experience-description">
              RAG assistant over internal project data, migration of a web ordering platform to Azure, automation with UiPath and reporting tools, and a .NET MAUI barcode scanner app. Rookie of the Year 2025.
            </p>
            <div className="experience-roles">
              <div className="experience-role">
                <span className="role-title">Senior Software Engineer</span>
                <span className="role-duration">September 2026 - Present</span>
              </div>
              <div className="experience-role">
                <span className="role-title">Software Engineer</span>
                <span className="role-duration">June 2024 - September 2026</span>
              </div>
              <div className="experience-role experience-role-intern">
                <span className="role-title">Intern</span>
                <span className="role-duration">June 2023 - June 2024</span>
              </div>
            </div>
          </div>

          <div className="experience-card">
            <div className="experience-header">
              <h3>Backend Engineer</h3>
              <span className="experience-company">Kissflow</span>
              <span className="experience-duration">April 2021 - April 2022</span>
            </div>
            <p className="experience-location">Chennai, Tamil Nadu, India</p>
            <p className="experience-description">
              Built the analytics platform backend end to end as a microservice, including the reporting module, plus a PySpark migration from MongoDB to Snowflake.
            </p>
          </div>

          <div className="experience-card">
            <div className="experience-header">
              <h3>Software Engineer</h3>
              <span className="experience-company">HCL Technologies</span>
              <span className="experience-duration">September 2019 - July 2020</span>
            </div>
            <p className="experience-location">Chennai, Tamil Nadu, India</p>
            <p className="experience-description">
              Built an internal communication web app with Django.
            </p>
          </div>
        </div>
      </div>

      <div className="page-container" style={{ marginTop: "40px" }}>
        <h2 className="page-title">Education</h2>
        <div className="education-grid">
          <div className="education-card">
            <div className="education-header">
              <h3>Master of Technology - MTech</h3>
              <span className="education-institution">
                Vellore Institute of Technology
              </span>
              <span className="education-duration">
                September 2022 - September 2024
              </span>
            </div>
            <p className="education-specialization">
              Computer Science - Artificial Intelligence & Machine Learning
            </p>
            <p className="education-location">Vellore, Tamil Nadu, India</p>
          </div>

          <div className="education-card">
            <div className="education-header">
              <h3>Bachelor of Engineering - BE</h3>
              <span className="education-institution">
                R.M.D Engineering College
              </span>
              <span className="education-duration">2015 - 2019</span>
            </div>
            <p className="education-specialization">
              Electrical and Electronics Engineering
            </p>
            <p className="education-location">Chennai, Tamil Nadu, India</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
