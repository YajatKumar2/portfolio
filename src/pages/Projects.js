import React from 'react';

const projects = [
  {
    title: "Novera ERP",
    description: "Multi-tenant ERP for bakery businesses covering POS billing, purchasing, inventory, recipe-based production and dispatch across branches. Built solo with FastAPI, PostgreSQL and React, and piloted with a three-branch bakery. Private repository.",
  },
  {
    title: "FinDebate: Multi-Agent Financial Analysis",
    description: "Team project where five specialist agents analyse earnings-call transcripts. I built the RAG retrieval layer (ChromaDB, finance-specific embeddings) and ran the pipeline on the university HPC cluster with SLURM.",
    github: "https://github.com/sreekruthy/findebate",
    live: "https://yajatkumar2.github.io/webpage_for_findebate/"
  },
  {
    title: "ResumeIQ",
    description: "Compares a resume against a job description and explains the match: skill gaps, ATS checks and rewrite suggestions. Scoring runs locally, with optional LLM rewrites. FastAPI and React.",
    github: "https://github.com/YajatKumar2/ResumeIQ"
  },
  {
    title: "Fraud Detection System",
    description: "Team platform for flagging fraudulent transactions. I worked on the ML side: benchmarking classifiers and building a soft-voting ensemble with Legitimate / Suspicious / Fraud output.",
    github: "https://github.com/YajatKumar2/Credit-Card-Fraud-Detection"
  },
  {
    title: "CareLoop: Appointment No-Show Prediction",
    description: "Predicts which clinic bookings are likely to be no-shows and recommends who the front desk should call. Data cleaning, SQL analysis, logistic regression and Gemini note classification.",
    github: "https://github.com/YajatKumar2/careloop-no-show-guard"
  }
];

const otherProjects = [
  { title: "Named Entity Recognition on job descriptions (BERT)", github: "https://github.com/YajatKumar2/NER-on-job-decriptions" },
  { title: "Hotel Booking API", github: "https://github.com/YajatKumar2/Hotel-booking-api" },
  { title: "Low Poly 3D Immersive Farm Game (Unity)", github: "https://github.com/YajatKumar2/ImmersiveFarm_Game" }
];

function Projects() {
  return (
    <div className="projects">
      <h1>My Projects</h1>
      <div className="project-list">
        {projects.map((project, index) => (
          <div className="project-card" key={index}>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            {project.github && (
              <a href={project.github} target="_blank" rel="noreferrer">View on GitHub →</a>
            )}
            {project.live && (
              <> &nbsp; <a href={project.live} target="_blank" rel="noreferrer">Live page →</a></>
            )}
          </div>
        ))}
      </div>

      <h2>Other Projects</h2>
      <ul className="other-projects">
        {otherProjects.map((project, index) => (
          <li key={index}>
            <a href={project.github} target="_blank" rel="noreferrer">{project.title}</a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Projects;
