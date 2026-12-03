import React from "react";

const bodyTextStyle = {
  color: "var(--muted)",
  fontWeight: 400,
  fontStyle: "normal",
  fontSize: 16,
};

const valueTextStyle = {
  color: "var(--ink)",
  fontWeight: 400,
  fontStyle: "normal",
  fontSize: 16,
};

export default function Contact() {
  return (
    <section id="contact" className="page active" aria-label="Contact">

      <div className="photo-banner">
        <img src="/images/contact-banner.jpg" width="1000" height="300" alt="Team working together at a table" />
        <div>
          <span className="eyebrow">Get in touch</span>
          <h1>Contact us</h1>
          <p>Questions about a job, an application or your account? We are here to help.</p>
        </div>
      </div>

      <article className="card p-7 max-w-xl">
        <div className="profile-row">
          <strong>Location</strong>
          <span data-template-id="contact-email" className="canva-text" style={valueTextStyle}>
            Toronto, Ontario, Canada
          </span>
        </div>
        <div className="profile-row">
          <strong>Response time</strong>
          <span data-template-id="contact-response" className="canva-text" style={valueTextStyle}>
            Within 2 business days
          </span>
        </div>
        <p data-template-id="contact-help" className="canva-text soft mt-5 mb-0" style={bodyTextStyle}>
          Have a question about a job, an application or your account? Our team will get back to you as soon as possible.
        </p>
      </article>

    </section>
  );
}