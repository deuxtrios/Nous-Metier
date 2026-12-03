import React from "react";
import { Link, Outlet } from "react-router-dom";
import Header from "./Header";

const Layout = () => (
  <>
    <Header />
    <main className="wrap">
      <Outlet />
    </main>
    <footer className="footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <Link to="/" className="brand">
              <img src="/nous-metier-icon.svg" alt="" width="34" height="34" />
              <span className="brand-name">Nous Métier</span>
            </Link>
            <p>Canadian jobs, open to everyone. Find one-day, part-time and full-time work in Canada, from anywhere.</p>
          </div>
          <div>
            <h2>Job seekers</h2>
            <ul>
              <li><Link to="/jobs">Find jobs</Link></li>
              <li><Link to="/signup">Create account</Link></li>
              <li><Link to="/signin">Sign in</Link></li>
            </ul>
          </div>
          <div>
            <h2>Company</h2>
            <ul>
              <li><Link to="/post-job">Post a job</Link></li>
              <li><Link to="/about">About us</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>&copy; 2026 <strong>Nous Métier</strong>. All rights reserved.</span>
          <span>Made in Toronto, Canada</span>
        </div>
      </div>
    </footer>
  </>
);

export default Layout;
