import React, { useState } from "react";
import "./Home.css";
import "./Page.css";

interface Certificate {
  id: string;
  name: string;
  filename?: string;
  category: string;
  description: string;
  instructor?: string;
  covers?: string[];
  link?: string;
}

const Certificates: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const certificates: Certificate[] = [
    {
      id: "13",
      name: "Agentic AI",
      category: "ai-ml",
      description: "DeepLearning.AI, 2025",
      instructor: "Andrew Ng",
      covers: [
        "Reflection, tool use, planning and multi-agent patterns",
        "Evals and error analysis for agent workflows",
        "Building agents in Python, without relying on a framework",
      ],
      link: "https://www.deeplearning.ai/courses/agentic-ai",
    },
    {
      id: "14",
      name: "LLM Fine-Tuning",
      category: "ai-ml",
      description: "DeepLearning.AI, 2025",
      covers: [
        "Where post-training fits in the LLM lifecycle",
        "Supervised fine-tuning and reinforcement learning",
        "Preparing good training data",
      ],
    },
    {
      id: "15",
      name: "Machine Learning to Production",
      category: "ai-ml",
      description: "DeepLearning.AI, 2025",
      instructor: "Andrew Ng",
      covers: [
        "Project scoping and data needs",
        "Model baselines and modelling strategy",
        "Deployment patterns and handling concept drift",
      ],
      link: "https://www.deeplearning.ai/courses/machine-learning-in-production",
    },
    {
      id: "16",
      name: "Retrieval Augmented Generation (RAG)",
      category: "ai-ml",
      description: "DeepLearning.AI, 2023",
      instructor: "Zain Hasan",
      covers: [
        "Keyword and semantic search, Reciprocal Rank Fusion",
        "Vector databases, chunking and reranking",
        "Evaluating and running RAG in production",
      ],
      link: "https://www.deeplearning.ai/courses/retrieval-augmented-generation-rag",
    },
    {
      id: "1",
      name: "Data Structures",
      filename: "Data Structures.pdf",
      category: "computer-science",
      description: "Data Structures and Algorithms certification",
    },
    {
      id: "2",
      name: "AZ-204 Azure Developer Associate (Training)",
      filename: "AZ 204 Azure.pdf",
      category: "cloud",
      description: "Microsoft Azure Developer Associate certification",
    },
    {
      id: "3",
      name: ".NET MAUI",
      filename: "dotNET MAUI.pdf",
      category: "programming",
      description: ".NET Multi-platform App UI development certification",
    },
    {
      id: "4",
      name: "Google Cloud Fundamentals (Training)",
      filename: "Google Cloud Fundamentals.pdf",
      category: "cloud",
      description: "Google Cloud Platform fundamentals certification",
    },
    {
      id: "5",
      name: "CSS Certificate",
      filename: "CSS_Certificate.pdf",
      category: "web",
      description: "CSS styling and design certification",
    },
    {
      id: "6",
      name: "Docker Certificate",
      filename: "Docker_Certificate.pdf",
      category: "devops",
      description: "Docker containerization certification",
    },
    {
      id: "7",
      name: "Django & React Certificate",
      filename: "Django&React_Certificate.pdf",
      category: "web",
      description: "Full-stack development with Django and React",
    },
    {
      id: "8",
      name: "JavaScript Certificate",
      filename: "Javascript_Certificate.pdf",
      category: "web",
      description: "JavaScript programming certification",
    },
    {
      id: "9",
      name: "Machine Learning Specialization",
      filename: "ML_specialization.pdf",
      category: "ai-ml",
      description: "Machine learning specialization certification",
    },
    {
      id: "10",
      name: "PostgreSQL Certificate",
      filename: "PostgresSQL Certificate.pdf",
      category: "database",
      description: "PostgreSQL database management certification",
    },
    {
      id: "11",
      name: "Python Certificate",
      filename: "Python_Certificate.pdf",
      category: "programming",
      description: "Python programming certification",
    },
    {
      id: "12",
      name: "UI/UX Course Certificate",
      filename: "UI-UX-Course-Certificate (1).pdf",
      category: "design",
      description: "User interface and user experience design certification",
    },
  ];

  const categories = [
    { id: "all", name: "All Certificates", count: certificates.length },
    {
      id: "computer-science",
      name: "Computer Science",
      count: certificates.filter((c) => c.category === "computer-science")
        .length,
    },
    {
      id: "cloud",
      name: "Cloud Computing",
      count: certificates.filter((c) => c.category === "cloud").length,
    },
    {
      id: "web",
      name: "Web Development",
      count: certificates.filter((c) => c.category === "web").length,
    },
    {
      id: "programming",
      name: "Programming",
      count: certificates.filter((c) => c.category === "programming").length,
    },
    {
      id: "ai-ml",
      name: "AI & ML",
      count: certificates.filter((c) => c.category === "ai-ml").length,
    },
    {
      id: "database",
      name: "Database",
      count: certificates.filter((c) => c.category === "database").length,
    },
    {
      id: "devops",
      name: "DevOps",
      count: certificates.filter((c) => c.category === "devops").length,
    },
    {
      id: "design",
      name: "Design",
      count: certificates.filter((c) => c.category === "design").length,
    },
  ];

  const filteredCertificates =
    selectedCategory === "all"
      ? certificates
      : certificates.filter((cert) => cert.category === selectedCategory);

  const categoryName = (id: string) =>
    categories.find((c) => c.id === id)?.name ?? id;

  return (
    <div className="pf">
      <div className="pf-wrap pf-page">
        <div className="pf-label">Certificates</div>
        <h1>Courses and credentials.</h1>
        <p className="pf-lead">
          Professional certifications and training across technologies and
          skills.
        </p>

        <div className="pf-filters">
          {categories.map((category) => (
            <button
              key={category.id}
              aria-pressed={selectedCategory === category.id}
              onClick={() => setSelectedCategory(category.id)}
            >
              {category.name} ({category.count})
            </button>
          ))}
        </div>

        <div className="pf-certs">
          {filteredCertificates.map((certificate) => (
            <article key={certificate.id} className="pf-card pf-cert">
              <div className="pf-label">
                {categoryName(certificate.category)}
              </div>
              <h3>{certificate.name}</h3>
              <p>{certificate.description}</p>

              {certificate.filename ? (
                <>
                  <a
                    href={`/pdf/${certificate.filename}`}
                    target="_blank"
                    rel="noreferrer"
                    className="pf-cert-body pf-preview"
                  >
                    <img
                      src={`/pdf/thumbs/${certificate.filename.replace(".pdf", ".jpg")}`}
                      alt={`${certificate.name}, preview`}
                      loading="lazy"
                    />
                  </a>
                  <a
                    href={`/pdf/${certificate.filename}`}
                    download
                    className="pf-btn"
                  >
                    Download PDF
                  </a>
                </>
              ) : (
                <>
                  <div className="pf-cert-body pf-covers">
                    <strong>What the course covers</strong>
                    <ul>
                      {certificate.covers?.map((topic) => (
                        <li key={topic}>{topic}</li>
                      ))}
                    </ul>
                    {certificate.instructor && (
                      <div className="pf-mono">
                        Instructor: {certificate.instructor}
                      </div>
                    )}
                  </div>
                  {certificate.link && (
                    <a
                      href={certificate.link}
                      target="_blank"
                      rel="noreferrer"
                      className="pf-btn"
                    >
                      Course page
                    </a>
                  )}
                </>
              )}
            </article>
          ))}
        </div>

        {filteredCertificates.length === 0 && (
          <p>No certificates found in this category.</p>
        )}
      </div>
    </div>
  );
};

export default Certificates;
