import React, { useState } from "react";
import { Link } from "react-router-dom";
import { create } from "./api/api-user";

export default function SignUp() {
  const [role, setRole] = useState("Job seeker");
  const [values, setValues] = useState({
    first: "",
    last: "",
    email: "",
    phone: "",
    country: "",
    password: "",
    error: "",
    open: false
  });

  const handleChange = name => event => {
    setValues({ ...values, [name]: event.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const user = {
      name: values.first + " " + values.last,
      email: values.email || undefined,
      phone: values.phone || undefined,
      country: values.country || undefined,
      accountType: role,
      password: values.password || undefined
    };
    create(user).then((data) => {
      if (data && data.error) {
        setValues({ ...values, error: data.error });
      } else {
        setValues({ ...values, error: "", open: true });
      }
    });
  };

  if (values.open) {
    return (
      <section id="signup" className="page active" aria-label="Sign up">
        <div className="card authcard text-center">
          <span className="eyebrow">ACCOUNT CREATED</span>
          <h1 className="mt-3">Welcome to Nous Métier</h1>
          <p className="soft">Your account was created. Sign in to continue.</p>
          <Link to="/signin" className="btn mt-3">Sign in</Link>
        </div>
      </section>
    );
  }

  return (
    <section id="signup" className="page active" aria-label="Sign up">

      <div className="authpage">
      <div className="auth-photo">
        <img src="/images/signup.jpg" width="500" height="700" alt="Young woman working in a clothing store" />
        <p>Join Nous Métier and find work that fits your life.</p>
      </div>
      <form id="signupForm" className="card authcard" onSubmit={handleSubmit}>
        <span className="eyebrow">GET STARTED</span>
        <h1 data-template-id="signup-title" className="canva-text mt-3">
          Create your account
        </h1>
        <p className="soft">Explore jobs or start posting opportunities.</p>

        <label>I am a</label>
        <div className="segment" role="group" aria-label="Account role">
          <button
            type="button"
            className={role === "Job seeker" ? "active" : ""}
            aria-pressed={role === "Job seeker"}
            onClick={() => setRole("Job seeker")}
          >
            Job seeker
          </button>
          <button
            type="button"
            className={role === "Employer" ? "active" : ""}
            aria-pressed={role === "Employer"}
            onClick={() => setRole("Employer")}
          >
            Employer
          </button>
        </div>

        <div className="fields">
          <div className="field">
            <label htmlFor="signupFirst">First name</label>
            <input id="signupFirst" required value={values.first} onChange={handleChange("first")} placeholder="First name" autoComplete="given-name" />
          </div>
          <div className="field">
            <label htmlFor="signupLast">Last name</label>
            <input id="signupLast" required value={values.last} onChange={handleChange("last")} placeholder="Last name" autoComplete="family-name" />
          </div>
          <div className="field full">
            <label htmlFor="signupEmail">Email</label>
            <input id="signupEmail" required value={values.email} onChange={handleChange("email")} type="email" placeholder="you@example.com" autoComplete="email" />
          </div>
          <div className="field full">
            <label htmlFor="signupPhone">Phone</label>
            <input id="signupPhone" required value={values.phone} onChange={handleChange("phone")} type="tel" placeholder="Phone number" autoComplete="tel" />
          </div>
          <div className="field full">
            <label htmlFor="signupCountry">Country</label>
            <input id="signupCountry" required value={values.country} onChange={handleChange("country")} placeholder="Country" />
          </div>
          <div className="field full">
            <label htmlFor="signupPassword">Password</label>
            <input
              id="signupPassword"
              required
              value={values.password}
              onChange={handleChange("password")}
              minLength={6}
              type="password"
              autoComplete="new-password"
              placeholder="At least 6 characters"
            />
          </div>
        </div>

        {values.error && <p className="form-error">{values.error}</p>}
        <button type="submit" className="btn mt-5">Sign up</button>
        <p className="text-center soft mt-5 mb-0">
          Already have an account? <Link to="/signin" className="linkbtn">Sign in</Link>
        </p>
      </form>
      </div>

    </section>
  );
}