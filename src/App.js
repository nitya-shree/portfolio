import React from "react";

const sectionStyle = {
  marginBottom: "40px",
};

const cardStyle = {
  background: "#1e1e1e",
  padding: "20px",
  borderRadius: "12px",
  boxShadow: "0 4px 20px rgba(0,0,0,0.3)",
  transition: "transform 0.2s",
};

function App() {
  return (
    <div className="container">

      {/* HERO */}
      <section style={sectionStyle}>
        <h1 className="title">Nitya Shree 👋</h1>
        <h3 className="subtitle">Full Stack Developer (MERN Stack)</h3>
        <p className="text">
          Building scalable web applications with focus on backend systems and APIs.
        </p>
      </section>

      {/* ABOUT */}
      <section style={sectionStyle}>
        <h2>About</h2>
        <div style={cardStyle} className="card">
          <p>
            I am an aspiring full stack developer passionate about solving real-world problems 
            using React, Node.js, and MongoDB. I enjoy building efficient backend systems 
            and user-friendly applications.
          </p>
        </div>
      </section>

      {/* SKILLS */}
      <section style={sectionStyle}>
        <h2>Skills</h2>
        <div className="grid">
          {["React", "Node.js", "Express", "MongoDB", "JavaScript", "Git"].map((skill) => (
            <div key={skill} className="skill">{skill}</div>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section style={sectionStyle}>
        <h2>Projects</h2>

        <div style={cardStyle} className="card">
          <h3>Unified Web Operations Management System</h3>
          <p>
            A full-stack system to manage complaints, tasks, and operations with role-based access.
          </p>

          <a
            href="https://github.com/nitya-shree/Unified-Web-Operations-Management-System"
            target="_blank"
            rel="noreferrer"
            className="btn"
          >
            View GitHub
          </a>
        </div>

      </section>

      {/* CONTACT */}
      <section style={sectionStyle}>
        <h2>Contact</h2>
        <div style={cardStyle}>
          <p>Email: nityashree.ag23@bitsathy.ac.in</p>
          <p>
            GitHub:{" "}
            <a href="https://github.com/nitya-shree" target="_blank" rel="noreferrer">
              github.com/nitya-shree
            </a>
          </p>
        </div>
      </section>

    </div>
  );
}

export default App;