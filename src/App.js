function App() {
  return (
    <div style={{ fontFamily: "Arial, sans-serif", background: "#f4f6f8", color: "#222" }}>

      {/* HEADER */}
      <header style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "20px 40px",
        background: "white",
        boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
        position: "sticky",
        top: 0
      }}>
        <h2 style={{ margin: 0 }}>Shafrin Portfolio</h2>

        <nav style={{ display: "flex", gap: "20px" }}>
          <a href="#about" style={{ textDecoration: "none", color: "#333" }}>About</a>
          <a href="#skills" style={{ textDecoration: "none", color: "#333" }}>Skills</a>
          <a href="#projects" style={{ textDecoration: "none", color: "#333" }}>Projects</a>
          <a href="#contact" style={{ textDecoration: "none", color: "#333" }}>Contact</a>
        </nav>
      </header>

      {/* HERO */}
      <section style={{
        padding: "90px 20px",
        textAlign: "center",
        background: "linear-gradient(135deg, #667eea, #764ba2)",
        color: "white"
      }}>
        <h1 style={{ fontSize: "44px", marginBottom: "10px" }}>
          Hi, I’m a Web Developer 👋
        </h1>

        <p style={{ maxWidth: "600px", margin: "0 auto", fontSize: "18px", opacity: 0.9 }}>
          I build modern, responsive web applications using React.
        </p>
      </section>

      {/* ABOUT */}
      <section id="about" style={{ padding: "60px 20px", maxWidth: "900px", margin: "auto" }}>
        <h2>About Me</h2>
        <p style={{ color: "#555", lineHeight: "1.8" }}>
          I am a passionate web developer focused on building real-world projects,
          clean UI, and deploying applications using modern tools like React and Vercel.
        </p>
      </section>

      {/* SKILLS */}
      <section id="skills" style={{ padding: "60px 20px", background: "white" }}>
        <h2 style={{ textAlign: "center" }}>Skills</h2>

        <div style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "12px",
          marginTop: "20px"
        }}>
          {[
            "HTML", "CSS", "JavaScript", "React",
            "Node.js", "Express", "Git", "GitHub", "Bootstrap"
          ].map(skill => (
            <span key={skill} style={{
              padding: "10px 15px",
              background: "#f0f0f0",
              borderRadius: "20px",
              fontSize: "14px"
            }}>
              {skill}
            </span>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" style={{ padding: "60px 20px", background: "#f4f6f8" }}>
        <h2 style={{ textAlign: "center" }}>Projects</h2>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: "20px",
          marginTop: "30px",
          maxWidth: "1000px",
          marginLeft: "auto",
          marginRight: "auto"
        }}>

          {/* TO-DO APP */}
          <div style={cardStyle}>
            <h3>To-Do App</h3>
            <p style={{ color: "#666" }}>Task manager built with React</p>

            <div style={btnContainer}>
              <a href="https://todo-app-sooty-tau-10.vercel.app"
                target="_blank"
                rel="noreferrer"
                style={btn("#764ba2")}>
                Live Demo
              </a>

              <a href="YOUR_TODO_GITHUB_LINK"
                target="_blank"
                rel="noreferrer"
                style={btn("#333")}>
                GitHub
              </a>
            </div>
          </div>

          {/* WEATHER APP */}
          <div style={cardStyle}>
            <h3>Weather App</h3>
            <p style={{ color: "#666" }}>Real-time weather using API</p>

            <div style={btnContainer}>
              <a href="https://weather-app-rho-eight-70.vercel.app/"
                target="_blank"
                rel="noreferrer"
                style={btn("#764ba2")}>
                Live Demo
              </a>

              <a href="YOUR_WEATHER_GITHUB_LINK"
                target="_blank"
                rel="noreferrer"
                style={btn("#333")}>
                GitHub
              </a>
            </div>
          </div>

          {/* PORTFOLIO PROJECT (YOURSELF) */}
          <div style={{
            ...cardStyle,
            border: "2px solid #764ba2"
          }}>
            <h3>Portfolio Website</h3>
            <p style={{ color: "#666" }}>
              Personal portfolio built with React and deployed on Vercel
            </p>

            <div style={btnContainer}>
              <a href="YOUR_PORTFOLIO_VERCEL_LINK"
                target="_blank"
                rel="noreferrer"
                style={btn("#764ba2")}>
                Live Demo
              </a>

              <a href="YOUR_PORTFOLIO_GITHUB_LINK"
                target="_blank"
                rel="noreferrer"
                style={btn("#333")}>
                GitHub
              </a>
            </div>
          </div>

        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" style={{
        padding: "60px 20px",
        textAlign: "center",
        background: "white"
      }}>
        <h2>Contact</h2>
        <p>Email: shafrinparvesh@gmail.com</p>
        <p>GitHub: github.com/shafrinparvesh</p>
      </section>

      {/* FOOTER */}
      <footer style={{
        textAlign: "center",
        padding: "20px",
        fontSize: "14px",
        color: "#777"
      }}>
        © 2026 Shafrin Banu. Built with React
      </footer>

    </div>
  );
}

/* STYLES */
const cardStyle = {
  background: "white",
  padding: "20px",
  borderRadius: "12px",
  boxShadow: "0 5px 15px rgba(0,0,0,0.08)"
};

const btnContainer = {
  marginTop: "15px",
  display: "flex",
  gap: "10px"
};

const btn = (color) => ({
  padding: "8px 12px",
  borderRadius: "6px",
  background: color,
  color: "white",
  textDecoration: "none",
  fontSize: "14px",
  fontWeight: "bold"
});

export default App;