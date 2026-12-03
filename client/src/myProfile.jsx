import React, { useState, useEffect } from "react";
import { Navigate } from "react-router-dom";
import auth from "./lib/auth-helper";
import { read, update, remove } from "./api/api-user";

const headingStyle = {
  color: "var(--ink)",
  fontWeight: 700,
  fontStyle: "normal",
  fontSize: 24,
};

export default function MyProfile() {
  const [editing, setEditing] = useState(false);
  const [confirmingDelete, setConfirmingDelete] = useState(false);
  const [user, setUser] = useState({ name: "", email: "", phone: "", country: "", accountType: "" });
  const [values, setValues] = useState({ name: "", phone: "", country: "" });
  const [redirect, setRedirect] = useState(false);
  const jwt = auth.isAuthenticated();

  useEffect(() => {
    if (!jwt) return;
    const abortController = new AbortController();
    const signal = abortController.signal;
    read({ userId: jwt.user._id }, { t: jwt.token }, signal).then((data) => {
      if (data && !data.error) {
        setUser(data);
        setValues({ name: data.name || "", phone: data.phone || "", country: data.country || "" });
      }
    });
    return () => abortController.abort();
  }, [jwt.token]);

  const handleChange = name => event => {
    setValues({ ...values, [name]: event.target.value });
  };

  const handleSave = (e) => {
    e.preventDefault();
    update({ userId: jwt.user._id }, { t: jwt.token }, values).then((data) => {
      if (data && !data.error) {
        setUser(data);
        setEditing(false);
      }
    });
  };

  const handleDelete = () => {
    remove({ userId: jwt.user._id }, { t: jwt.token }).then((data) => {
      if (data && !data.error) {
        auth.clearJWT(() => setRedirect(true));
      }
    });
  };

  if (!jwt || redirect) {
    return <Navigate to="/signin" />;
  }

  const initials = (user.name || jwt.user.name).split(" ").map(n => n[0]).join("").slice(0, 2).toUpperCase();

  return (
    <section id="profile" className="page active" aria-label="My profile">

      <div className="pageintro">
        <h1 data-template-id="profile-title" className="canva-text">
          My profile
        </h1>
        <p className="soft">Your account details and job preferences.</p>
      </div>

      <div className="profile-grid">

        <article className="card p-6">
          <div className="flex gap-4 items-center mb-5">
            <div className="company-icon" aria-hidden="true">{initials}</div>
            <div>
              <h2 id="profileName" className="mb-0">{user.name}</h2>
              <span id="profileRole" className="soft">{user.accountType || "Job seeker"}</span>
            </div>
          </div>

          <div className="profile-row"><strong>Email</strong><span id="profileEmail">{user.email}</span></div>
          <div className="profile-row"><strong>Phone</strong><span id="profilePhone">{user.phone || "Not added"}</span></div>
          <div className="profile-row"><strong>Country</strong><span id="profileCountry">{user.country || "Not added"}</span></div>

          <div className="flex flex-wrap gap-2 mt-5">
            <button type="button" id="editProfile" className="btn secondary" onClick={() => setEditing(true)}>
              Edit profile
            </button>
            <button type="button" id="deleteAccount" className="btn quiet" onClick={() => setConfirmingDelete(true)}>
              Delete account
            </button>
          </div>

          <div id="deleteConfirm" hidden={!confirmingDelete} className="mt-4 p-3 rounded-xl bg-gray-50 border">
            <p className="text-sm mb-2">Delete your account? This cannot be undone.</p>
            <button type="button" id="confirmDelete" className="btn" onClick={handleDelete}>Delete my account</button>
            <button type="button" id="cancelDelete" className="linkbtn ml-2" onClick={() => setConfirmingDelete(false)}>
              Cancel
            </button>
          </div>

          <form id="profileForm" hidden={!editing} className="mt-5" onSubmit={handleSave}>
            <div className="field mb-3">
              <label htmlFor="editName">Full name</label>
              <input id="editName" required value={values.name} onChange={handleChange("name")} />
            </div>
            <div className="field mb-3">
              <label htmlFor="editPhone">Phone</label>
              <input id="editPhone" value={values.phone} onChange={handleChange("phone")} />
            </div>
            <div className="field mb-3">
              <label htmlFor="editCountry">Country</label>
              <input id="editCountry" value={values.country} onChange={handleChange("country")} />
            </div>
            <button type="submit" className="btn">Save changes</button>
            <button type="button" id="cancelEdit" className="linkbtn ml-2" onClick={() => setEditing(false)}>
              Cancel
            </button>
          </form>
        </article>

        <article className="card p-6">
          <h2 data-template-id="preferences-title" className="canva-text" style={headingStyle}>
            Job preferences
          </h2>
          <p className="soft">Preferred categories</p>
          <div className="tags">
            <span className="tag">Food service ×</span>
            <span className="tag">Retail ×</span>
          </div>

          <p className="soft mt-6">Preferred job types</p>
          <div className="tags">
            <span className="tag blue">Part-time ×</span>
            <span className="tag blue">One-day ×</span>
          </div>

        </article>

      </div>
    </section>
  );
}