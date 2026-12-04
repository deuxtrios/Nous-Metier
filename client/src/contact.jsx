import React, { useState } from "react";
import { create } from "./api/api-contact";

const bodyTextStyle = {
  color: "var(--muted)",
  fontWeight: 400,
  fontStyle: "normal",
  fontSize: 16,
};

const initialForm = {
  firstName: "",
  lastName: "",
  email: "",
  company: "",
  message: "",
};

const styles = `
  @import url("https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Plus+Jakarta+Sans:wght@700;800&display=swap");

  .nm-contact {
    --nm-navy: #14213d;
    --nm-text: #3d4659;
    --nm-muted: #6b7280;
    --nm-orange: #e8964f;
    --nm-orange-dark: #d9813a;
    --nm-teal: #0f7a68;
    --nm-cream: #fdf1e6;
    --nm-border: #ece4da;

    font-family: "Inter", system-ui, sans-serif;
    color: var(--nm-text);
    background: linear-gradient(135deg, #fbe6d3 0%, var(--nm-cream) 45%, #fffaf5 100%);
    padding: 48px 16px 64px;
  }

  .nm-contact__inner {
    max-width: 640px;
    margin: 0 auto;
  }

  .nm-form {
    background: #fff;
    border-radius: 24px;
    padding: 32px;
    box-shadow: 0 12px 40px rgba(20, 33, 61, 0.08);
    display: grid;
    gap: 20px;
  }

  .nm-form__row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 16px;
  }

  .nm-field {
    display: grid;
    gap: 6px;
  }

  .nm-field label {
    font-size: 14px;
    font-weight: 600;
    color: var(--nm-navy);
  }

  .nm-field__optional {
    font-weight: 400;
    color: var(--nm-muted);
  }

  .nm-field input,
  .nm-field textarea {
    font: inherit;
    font-size: 16px;
    color: var(--nm-navy);
    background: #fffaf6;
    border: 1.5px solid var(--nm-border);
    border-radius: 14px;
    padding: 12px 16px;
    transition: border-color 0.15s, box-shadow 0.15s, background 0.15s;
  }

  .nm-field textarea {
    min-height: 130px;
    resize: vertical;
  }

  .nm-field input:focus,
  .nm-field textarea:focus {
    outline: none;
    background: #fff;
    border-color: var(--nm-orange);
    box-shadow: 0 0 0 4px rgba(232, 150, 79, 0.2);
  }

  .nm-form__button {
    justify-self: start;
    font: inherit;
    font-weight: 600;
    font-size: 16px;
    color: var(--nm-navy);
    background: var(--nm-orange);
    border: none;
    border-radius: 999px;
    padding: 14px 32px;
    cursor: pointer;
    transition: background 0.15s, transform 0.15s;
  }

  .nm-form__button:hover {
    background: var(--nm-orange-dark);
  }

  .nm-form__button:active {
    transform: translateY(1px);
  }

  .nm-form__button:focus-visible {
    outline: 3px solid var(--nm-navy);
    outline-offset: 3px;
  }

  .nm-success {
    display: flex;
    align-items: center;
    gap: 14px;
    margin-top: 20px;
    background: #fff;
    border-radius: 16px;
    padding: 16px 20px;
    box-shadow: 0 8px 28px rgba(20, 33, 61, 0.1);
  }

  .nm-success__icon {
    flex-shrink: 0;
    display: grid;
    place-items: center;
    width: 40px;
    height: 40px;
    border-radius: 10px;
    background: var(--nm-teal);
    color: #fff;
    font-size: 20px;
    font-weight: 700;
  }

  .nm-success p {
    margin: 0;
    font-weight: 600;
    color: var(--nm-navy);
  }

  @media (max-width: 560px) {
    .nm-form {
      padding: 24px 20px;
    }
    .nm-form__row {
      grid-template-columns: 1fr;
    }
    .nm-form__button {
      justify-self: stretch;
    }
  }
`;

export default function Contact() {
  const [formData, setFormData] = useState(initialForm);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const data = await create(formData);
    if (!data || data.error) {
      setError(data ? data.error : "Could not send your message. Please try again.");
      setSubmitted(false);
    } else {
      setError("");
      setFormData(initialForm);
      setSubmitted(true);
    }
  }

  return (
    <section id="contact" className="page active" aria-label="Contact">
      <style>{styles}</style>

      <div className="photo-banner">
        <img
          src="/images/contact-banner.jpg"
          width="1000"
          height="300"
          alt="Team working together at a table"
        />
        <div>
          <span className="eyebrow">Get in touch</span>
          <h1>Contact us</h1>
          <p>Questions about a job, an application or your account? We are here to help.</p>
        </div>
      </div>

      <div className="nm-contact">
        <div className="nm-contact__inner">
          <form className="nm-form" onSubmit={handleSubmit}>
            <div className="nm-form__row">
              <div className="nm-field">
                <label htmlFor="firstName">First Name</label>
                <input
                  type="text"
                  id="firstName"
                  name="firstName"
                  autoComplete="given-name"
                  value={formData.firstName}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="nm-field">
                <label htmlFor="lastName">Last Name</label>
                <input
                  type="text"
                  id="lastName"
                  name="lastName"
                  autoComplete="family-name"
                  value={formData.lastName}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="nm-field">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                autoComplete="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="nm-field">
              <label htmlFor="company">
                Company <span className="nm-field__optional">(optional)</span>
              </label>
              <input
                type="text"
                id="company"
                name="company"
                autoComplete="organization"
                value={formData.company}
                onChange={handleChange}
              />
            </div>

            <div className="nm-field">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
              />
            </div>

            {error && <p className="form-error">{error}</p>}

            <button type="submit" className="nm-form__button">
              Submit
            </button>

            <p
              data-template-id="contact-help"
              className="canva-text soft mt-5 mb-0"
              style={bodyTextStyle}
            >
              Have a question about a job, an application or your account? Our team
              will get back to you as soon as possible.
            </p>
          </form>

          {submitted && (
            <div className="nm-success" role="status">
              <span className="nm-success__icon" aria-hidden="true">✓</span>
              <p>Thanks! We'll get back to you within 2 business days</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}