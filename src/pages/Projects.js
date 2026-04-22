import React from 'react';

const projects = [
  {
    title: "Named Entity Recognition",
    description: "NER model on job descriptions using BERT, helping companies extract meaningful information from text.",
    github: "https://github.com/YajatKumar2/NER-on-job-decriptions"
  },
  {
    title: "Hotel Booking API",
    description: "A working hotel booking API with real-time updates, booking management and admin controls.",
    github: "https://github.com/YajatKumar2/Hotel-booking-api"
  },
  {
    title: "Low Poly 3D Immersive Farm Game",
    description: "An immersive 3D farm game built in Unity, inspired by HayDay.",
    github: "https://github.com/YajatKumar2/ImmersiveFarm_Game"
  }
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
            <a href={project.github} target="_blank" rel="noreferrer">View on GitHub →</a>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Projects;