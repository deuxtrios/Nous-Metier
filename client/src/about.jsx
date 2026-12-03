import React from "react";

const headingStyle = {
  color: "var(--ink)",
  fontWeight: 700,
  fontStyle: "normal",
  fontSize: 24,
};

const bodyTextStyle = {
  color: "var(--muted)",
  fontWeight: 400,
  fontStyle: "normal",
  fontSize: 16,
};

export default function About() {
  return (
    <section id="about" className="page active" aria-label="About">

      <div className="photo-banner">
        <img src="/images/about-banner.jpg" width="1000" height="300" alt="Team members putting their hands together" />
        <div>
          <span className="eyebrow">About us</span>
          <h1>About Nous Métier</h1>
          <p>A student-built job site for finding Canadian work without borders.</p>
        </div>
      </div>

      <div className="splitbox">
        <article className="card">
          <h2 data-template-id="about-seekers-title" className="canva-text" style={headingStyle}>
            Opportunity for job seekers
          </h2>
          <p data-template-id="about-seekers-copy" className="canva-text soft" style={bodyTextStyle}>
            Browse one-day, part-time, and full-time openings, including roles open to applicants living outside Canada.
          </p>
        </article>

        <article className="card">
          <h2 data-template-id="about-employers-title" className="canva-text" style={headingStyle}>
            A simpler way to post
          </h2>
          <p data-template-id="about-employers-copy" className="canva-text soft" style={bodyTextStyle}>
            Employers can describe their role, requirements, schedule, and whether international applicants are welcome.
          </p>
        </article>
      </div>

      <div className="card p-7 mt-5">
        <h2 data-template-id="about-project-title" className="canva-text" style={headingStyle}>
          Built as a MERN project
        </h2>
        <p data-template-id="about-project-copy" className="canva-text soft mb-0" style={bodyTextStyle}>
          This interactive prototype maps the core screens and flows for a student team to implement with MongoDB, Express, React, and Node.js.
        </p>
      </div>

    </section>
  );
}