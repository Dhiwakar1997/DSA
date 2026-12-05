import React from "react";
import { Link } from "react-router-dom";

const Projects: React.FC = () => {
  const dataStructuresProjects = [
    {
      id: "linkedlist",
      title: "🔗 Doubly Linked List",
      description:
        "Interactive linked list with basic operations and visualization.",
      status: "completed",
      link: "/linkedlist",
    },
    {
      id: "bst",
      title: "🌳 Binary Search Tree",
      description: "BST operations and traversals visualization.",
      status: "completed",
      link: "/bst",
    },
    {
      id: "sorting",
      title: "🔍 Sorting Algorithms",
      description: "Visualize and compare sorting algorithms.",
      status: "planned",
    },
    {
      id: "graph",
      title: "📊 Graph Algorithms",
      description: "Pathfinding and traversal in graphs.",
      status: "planned",
    },
    {
      id: "heap",
      title: "🏔️ Heap",
      description: "Priority queue with heap operations.",
      status: "planned",
    },
    {
      id: "hashtable",
      title: "🗂️ Hash Table",
      description: "Hashing and collision resolution strategies.",
      status: "planned",
    },
  ] as const;

  const getStatusBadge = (status: "completed" | "planned") => {
    const className = `badge ${
      status === "completed" ? "badge-success" : "badge-planned"
    }`;
    return <span className={className}>{status}</span>;
  };

  return (
    <div className="page-container">
      <h1 className="page-title">Portfolio Projects</h1>
      <p
        style={{
          textAlign: "center",
          marginBottom: "2rem",
          color: "var(--text-secondary)",
          fontSize: "1rem",
        }}
      >
        Personal projects and data structure visualizations.
      </p>

      <div style={{ marginBottom: "2.5rem" }}>
        <h2 className="page-title">Personal projects</h2>
        <div className="projects-grid">
          <a
            href="https://dhiwakar1997.github.io/trussel-ide/"
            target="_blank"
            rel="noopener noreferrer"
            className="project-card clickable-card"
          >
            <h3>🧩 Trussel (2026 - Present)</h3>
            <p>
              An IDE forked from VS Code that maps a repository into an
              architecture graph, so you design changes before agents build
              them. In beta.
            </p>
            <span className="project-link">Visit site →</span>
          </a>

          <div className="project-card">
            <h3>📖 ReadMyBook (2025 - April 2026)</h3>
            <p>
              Proof-of-concept mobile PDF reader with offline text-to-speech and
              a RAG chat over your books. Stopped because server costs rose and
              it was not financially viable or scalable. It taught me RAG in
              depth, LangGraph and state setup.
            </p>
            <span className="project-link">Concluded</span>
          </div>
        </div>
      </div>

      {/* Data Structures Projects */}
      <div>
        <h2
          style={{
            fontSize: "1.5rem",
            marginBottom: "1.5rem",
            color: "var(--text-strong)",
            textAlign: "center",
            background:
              "linear-gradient(45deg, var(--purple-500), var(--violet-400))",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          🧮 Data Structures & Algorithms
        </h2>
        <div className="projects-grid data-structures">
          {dataStructuresProjects.map((project) =>
            project.status === "completed" && project.link ? (
              <Link
                key={project.id}
                to={project.link}
                className="project-card clickable-card"
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    marginBottom: "0.5rem",
                  }}
                >
                  <h3 style={{ margin: 0, flex: 1 }}>{project.title}</h3>
                  <div
                    style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}
                  >
                    {getStatusBadge(project.status)}
                  </div>
                </div>

                <p style={{ marginBottom: "0.75rem" }}>{project.description}</p>

                <span className="project-link">Try Demo →</span>
              </Link>
            ) : (
              <div
                key={project.id}
                className="project-card clickable-card coming-soon"
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    marginBottom: "0.5rem",
                  }}
                >
                  <h3 style={{ margin: 0, flex: 1 }}>{project.title}</h3>
                  <div
                    style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}
                  >
                    {getStatusBadge(project.status)}
                  </div>
                </div>

                <p style={{ marginBottom: "0.75rem" }}>{project.description}</p>

                <span className="project-link">Coming soon</span>
              </div>
            )
          )}
        </div>
      </div>
    </div>
  );
};

export default Projects;
