import React from 'react';

function Home() {
  return (
    <div className="home">

      <section className="about">
        <h1>Yajat Kumar</h1>
        <img src={`${process.env.PUBLIC_URL}/profile.jpg`} alt="Profile" className="profile-pic" /><p>
          I am a final-year student pursuing a Bachelor's degree in Artificial Intelligence
          at Mahindra University (graduating 2027). My interest in AI began during my late high school
          years, when I was first introduced to the idea that machines could "think"
          and make decisions. For me, AI is not just a field of study, but a space
          that can reshape understanding and solve real-world problems.
        </p>
        <p>
          I enjoy taking ownership of projects and seeing them through to completion.
          In the long term, I aim to build a strong foundation as an engineer and
          eventually use that experience to create my own company.
        </p>
      </section>

      <section className="research">
        <h2>Research Interests</h2>
        <p>
          My research interests lie in Natural Language Processing, Machine Learning,
          and the practical application of AI to solve real-world problems, particularly
          in retrieval-augmented generation (RAG), LLM-based systems, information extraction
          and fraud detection.
        </p>
      </section>

      <section className="skills">
        <h2>Skills</h2>
        <ul>
          <li><strong>Languages:</strong> Python, Java, SQL</li>
          <li><strong>ML &amp; Deep Learning:</strong> PyTorch, Scikit-learn, XGBoost, LightGBM, NumPy, Pandas</li>
          <li><strong>LLMs &amp; NLP:</strong> RAG, Sentence Transformers, ChromaDB, Gemini API</li>
          <li><strong>Backend &amp; Databases:</strong> FastAPI, REST APIs, PostgreSQL, MySQL, MongoDB</li>
          <li><strong>Frontend:</strong> React</li>
          <li><strong>Tools &amp; DevOps:</strong> Git, GitHub Actions, Docker, SLURM</li>
        </ul>
      </section>

      <section className="details">
        <h2>Contact</h2>
        <ul>
          <li><strong>Email:</strong> <a href="mailto:yajatkumar005@gmail.com">yajatkumar005@gmail.com</a></li>
          <li><strong>GitHub:</strong> <a href="https://github.com/YajatKumar2" target="_blank" rel="noreferrer">github.com/YajatKumar2</a></li>
          <li><strong>LinkedIn:</strong> <a href="https://www.linkedin.com/in/yajat-kumar-154414285" target="_blank" rel="noreferrer">linkedin.com/in/yajat-kumar-154414285</a></li>
        </ul>
      </section>

    </div>
  );
}

export default Home;
