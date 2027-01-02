import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import { projects } from "./data";
import Introduction from "./components/introduction/Introduction";
import Projects, { photo } from "./components/portfolio/Projects";
import "@fontsource/work-sans/latin-400.css";
import "@fontsource/work-sans/latin-600.css";
import "./style.css";
const current = projects.find((p) => location.pathname === p.link);
const github = "https://github.com/Aynslielin";
if (current) document.title = current.title + " · Aynslie Lin";
function Home() {
  const [filter, set] = useState("All");
  return (
    <>
      <Introduction />
      <section id="projects" className="wrap">
        <small>Engineering portfolio</small>
        <h2>Selected projects</h2>
        <div className="filters">
          {["All", ...new Set(projects.map((p) => p.category))].map((f) => (
            <button key={f} aria-pressed={filter === f} onClick={() => set(f)}>
              {f}
            </button>
          ))}
        </div>
        <div className="grid">
          {projects
            .filter((p) => filter === "All" || filter === p.category)
            .map((p) => (
              <Projects key={p.id} data={p} />
            ))}
        </div>
      </section>
      <section className="research">
        <div className="wrap">
          <small>Undergraduate Research, funded by National Science and Technology Council　 /　 2025–26</small>
          <h2>Autonomous Dining Service Robot</h2>
          <p>
            Designed a small-scale robot that scans for plates, distinguishes empty plates from those holding food, and delivers a plate to designated table in a simulated restaurant.
          </p>
          <a href={projects[0].link}>Read the research story →</a>
        </div>
      </section>
      <section className="wrap split" id="about">
        <div>
          <small>About me</small>
          <h2>Hsin-Wei (Aynslie) Lin</h2>
          <p>
            I enjoy the moment a simulation meets a physical prototype. My work
            spans motion control, embedded vision, and digital hardware.
          </p>
          <h3>Education</h3>
          <p>
            University of Washington
            <br />
            M.S. Electrical & Computer Engineering · Expected 2028
          </p>
          <p>
            National Taiwan Ocean University
            <br />
            B.S. Electrical Engineering · 2026
          </p>
        </div>
        <div>
          <small>Technical skills</small>
          {[
            ["Programming", "C/C++, Python, MATLAB, SystemVerilog"],
            [
              "Embedded systems",
              "Arduino, ARM Cortex-M4F, UART, SPI, PWM, GPIO, ADC",
            ],
            ["Robotics and vision", "ROS, RViz, OpenCV, YOLOv8, GRBL"],
            [
              "Hardware and design",
              "SolidWorks, OrCAD, PSpice, Quartus, ModelSim",
            ],
          ].map(([k, v]) => (
            <div key={k}>
              <h3>{k}</h3>
              <p>{v}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
function Detail({ p }) {
  const next = projects[(projects.indexOf(p) + 1) % projects.length];
  return (
    <article>
      <a href="/#projects">← All projects</a>
      <div className="meta">
        <small>
          {p.category}　 /　 {p.date}
        </small>
      </div>
      <h1>{p.title}</h1>
      <p>{p.role}</p>
      <strong>{p.tools}</strong>
      <p>{p.description}</p>
      <div className="actions">
        {p.video && (
          <a className="btn" href={"https://youtu.be/" + p.video}>
            Watch demo ↗
          </a>
        )}
        {p.repo && <a href={github + "/" + p.repo}>GitHub ↗</a>}
      </div>
      <img src={photo(p.image)} alt={p.title} />
      {p.sections.map(([h, s, img, cap]) => (
        <section key={h}>
          <h2>{h}</h2>
          <p>{s}</p>
          {img && (
            <figure>
              <a href={photo(img)} target="_blank" rel="noopener noreferrer" title="Open full-size image"><img loading="lazy" src={photo(img)} alt={cap} /></a>
              <figcaption>{cap}</figcaption>
            </figure>
          )}
        </section>
      ))}
      <a href={next.link}>Next project · {next.title} →</a>
    </article>
  );
}
createRoot(document.getElementById("root")).render(
  <>
    <header>
      <nav className="wrap">
        <a href="/" className="brand">
          <b>AL</b> Aynslie Lin
        </a>
        <a href="/#projects">Projects</a>
        <a href="/#about">About</a>
        <a className="btn" href="#contact">
          Contact
        </a>
      </nav>
    </header>
    <main>{current ? <Detail p={current} /> : <Home />}</main>
    <footer id="contact">
      <div className="wrap">
        <h2>Get in touch</h2>
        <div className="actions">
          <a href="mailto:aynslielin@gmail.com">Email ↗</a>
          <a href={github}>GitHub ↗</a>
          <a href="https://www.linkedin.com/in/hsin-wei-lin/">LinkedIn ↗</a>
        </div>
        <p>© Aynslie Lin · Adapted from Picto by ThemeWagon</p>
      </div>
    </footer>
  </>,
);
