import React from "react";
export default function Introduction() {
  return (
    <section className="hero wrap">
      <div>
        <small>Seattle, WA　 /　 Electrical & Computer Engineering</small>
        <h1>
          Hello, I’m
          <br />
          Hsin-Wei (Aynslie) Lin<span>.</span>
        </h1>
        <p>
          I’m an ECE master’s student at the University of Washington. I build
          robots and embedded systems, from the mechanical parts to the software
          that moves them.
        </p>
        <div className="actions">
          <a className="btn" href="#projects">
            Explore projects ↓
          </a>
          <a href="#about">About me →</a>
        </div>
      </div>
      <img src="/media/portrait.jpg" alt="Hsin-Wei (Aynslie) Lin" />
    </section>
  );
}
