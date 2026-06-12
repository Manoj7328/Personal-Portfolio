import profile from "../assets/profile.jpg";

function Home() {
  return (
    <section className="hero">

      <img
        src={profile}
        alt="Manoj"
        className="profile-img"
      />

      <h1>Manoj S</h1>

      <h2 className="typing">
        Full Stack Developer
      </h2>

      <p>
        Passionate Full Stack Developer focused on building
        modern web applications using React, Node.js,
        MongoDB and JavaScript.
      </p>

      <div className="hero-buttons">
        <a
          href="/resume.pdf"
          target="_blank"
          rel="noreferrer"
          className="btn"
        >
          📄 View Resume
        </a>
      </div>

      <div className="social-links">
        <a
          href="https://github.com/Manoj7328/Personal-Portfolio.git"
          target="_blank"
          rel="noreferrer"
        >
          GitHub
        </a>

        <a
          href="https://www.linkedin.com/in/manoj-s-1a5a833aa?utm_source=share_via&utm_content=profile&utm_medium=member_android"
          target="_blank"
          rel="noreferrer"
        >
          LinkedIn
        </a>
      </div>

      <div className="stats">

        <div className="stat-card">
          <h3>10+</h3>
          <p>Projects</p>
        </div>

        <div className="stat-card">
          <h3>5+</h3>
          <p>Technologies</p>
        </div>

        <div className="stat-card">
          <h3>100%</h3>
          <p>Dedication</p>
        </div>

      </div>

    </section>
  );
}

export default Home;