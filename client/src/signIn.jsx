import React, { useState } from "react";
import { Link, Navigate, useLocation } from "react-router-dom";
import auth from "./lib/auth-helper";
import { signin } from "./lib/api-auth";

const bodyTextStyle = {
  color: "var(--muted)",
  fontWeight: 400,
  fontStyle: "normal",
  fontSize: 16,
};

export default function SignIn() {
  const location = useLocation();
  const [values, setValues] = useState({
    email: "",
    password: "",
    error: "",
    redirectToReferrer: false
  });

  const handleChange = name => event => {
    setValues({ ...values, [name]: event.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const user = {
      email: values.email || undefined,
      password: values.password || undefined
    };
    signin(user).then((data) => {
      if (!data || data.error) {
        setValues({ ...values, error: data ? data.error : "Could not sign in" });
      } else {
        auth.authenticate(data, () => {
          setValues({ ...values, error: "", redirectToReferrer: true });
        });
      }
    });
  };

  const { from } = location.state || { from: { pathname: "/dashboard" } };
  if (values.redirectToReferrer) {
    return <Navigate to={from} />;
  }

  return (
    <section id="signin" className="page active" aria-label="Sign in">

      <div className="authpage">
      <div className="auth-photo">
        <img src="/images/signin.jpg" width="500" height="560" alt="Smiling young man ready to start a new job" />
        <p>Welcome back! New jobs are waiting for you.</p>
      </div>
      <form id="signinForm" className="card authcard" onSubmit={handleSubmit}>
        <span className="eyebrow">WELCOME BACK</span>
        <h1 data-template-id="signin-title" className="canva-text mt-3">
          Sign in
        </h1>

        <div className="field">
          <label htmlFor="signinEmail">Email</label>
          <input id="signinEmail" type="email" required value={values.email} onChange={handleChange("email")} placeholder="you@example.com" autoComplete="email" />
        </div>
        <div className="field">
          <label htmlFor="signinPassword">Password</label>
          <input id="signinPassword" type="password" required value={values.password} onChange={handleChange("password")} placeholder="Password" autoComplete="current-password" />
        </div>

        {values.error && <p className="form-error">{values.error}</p>}
        <button type="submit" className="btn mt-2">Sign in</button>

        <p data-template-id="demo-note" className="canva-text text-center soft mt-5 mb-0" style={bodyTextStyle}>
          New to Nous Métier? <Link to="/signup">Create an account</Link>
        </p>
      </form>
      </div>

    </section>
  );
}