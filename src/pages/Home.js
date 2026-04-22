import React from 'react';

function Home() {
  return (
    <div className="home">

      <section className="about">
        <h1>A Yajat Kumar Chowdary</h1>
        <img src="/profile.jpg" alt="Profile" className="profile-pic" /><p>
          I am currently pursuing a Bachelor's degree in Artificial Intelligence
          at Mahindra University. My interest in AI began during my late high school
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
          and the practical application of AI to solve real-world problems — particularly
          in information extraction, fraud detection, and intelligent systems.
        </p>
      </section>

      <section className="skills">
        <h2>Skills</h2>
        <ul>
          <li>C, C#, Python, Java</li>
          <li>Unity Hub, SQL</li>
          <li>React, Node.js, TypeScript</li>
          <li>Canva AI — presentations and visual data assets</li>
        </ul>
      </section>

      <section className="details">
        <h2>Personal Details</h2>
        <ul>
          <li><strong>Phone:</strong> 7989801093</li>
          <li><strong>Personal Email:</strong> yajatkumar005@gmail.com</li>
          <li><strong>College Email:</strong> se23uari014@mahindrauniversity.edu.in</li>
        </ul>
      </section>

    </div>
  );
}

export default Home;