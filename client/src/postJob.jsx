import React, { useState, useEffect } from "react";
import { Navigate, Link, useParams } from "react-router-dom";
import auth from "./lib/auth-helper";
import { create, read, update } from "./api/api-job";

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

export default function PostJob() {
  const [values, setValues] = useState({
    title: "",
    company: "",
    location: "",
    type: "",
    category: "",
    pay: "",
    startDate: "",
    applyBy: "",
    description: "",
    requirements: "",
    schedule: "",
    abroad: false,
    image: "",
    error: "",
    redirect: false
  });
  const jwt = auth.isAuthenticated();
  const { id } = useParams();

  useEffect(() => {
    if (!id) return;
    const abortController = new AbortController();
    const signal = abortController.signal;
    read({ jobId: id }, signal).then((data) => {
      if (data && !data.error) {
        setValues((v) => ({
          ...v,
          title: data.title || "",
          company: data.company || "",
          location: data.location || "",
          type: data.type || "",
          category: data.category || "",
          pay: data.pay || "",
          startDate: data.startDate ? data.startDate.substring(0, 10) : "",
          applyBy: data.applyBy ? data.applyBy.substring(0, 10) : "",
          description: data.description || "",
          requirements: data.requirements || "",
          schedule: data.schedule || "",
          abroad: !!data.abroad
        }));
      }
    });
    return () => abortController.abort();
  }, [id]);

  const handleChange = name => event => {
    let value = event.target.value;
    if (name === "image") value = event.target.files[0];
    if (name === "abroad") value = event.target.checked;
    setValues({ ...values, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    let jobData = new FormData();
    values.title && jobData.append("title", values.title);
    values.company && jobData.append("company", values.company);
    values.location && jobData.append("location", values.location);
    values.type && jobData.append("type", values.type);
    values.category && jobData.append("category", values.category);
    values.pay && jobData.append("pay", values.pay);
    values.startDate && jobData.append("startDate", values.startDate);
    values.applyBy && jobData.append("applyBy", values.applyBy);
    values.description && jobData.append("description", values.description);
    values.requirements && jobData.append("requirements", values.requirements);
    values.schedule && jobData.append("schedule", values.schedule);
    jobData.append("abroad", values.abroad);
    values.image && jobData.append("image", values.image);

    const save = id ? update({ jobId: id }, { t: jwt.token }, jobData) : create({ t: jwt.token }, jobData);
    save.then((data) => {
      if (data && data.error) {
        setValues({ ...values, error: data.error });
      } else {
        setValues({ ...values, error: "", redirect: data._id });
      }
    });
  };

  if (!jwt) {
    return <Navigate to="/signin" />;
  }
  if (values.redirect) {
    return <Navigate to={"/jobs/" + values.redirect} />;
  }
  if (!id && !auth.isEmployer()) {
    return (
      <section id="post-job" className="page active" aria-label="Post a Job">
        <div className="pageintro">
          <h1 className="canva-text">Post a Job</h1>
          <p className="canva-text" style={bodyTextStyle}>
            Only employer accounts can post jobs. You are signed in as a job seeker.
          </p>
          <p>
            <Link className="btn" to="/jobs">Find jobs</Link>
          </p>
        </div>
      </section>
    );
  }

  return (
    <section id="post-job" className="page active" aria-label="Post a Job">

      <div className="pageintro">
        <h1 data-template-id="post-title" className="canva-text">
          {id ? "Edit Job" : "Post a Job"}
        </h1>
        <p data-template-id="post-subtitle" className="canva-text" style={bodyTextStyle}>
          Give applicants the details they need to decide if the role fits.
        </p>
      </div>

      <div className="form-layout">

        <form id="postForm" className="card formcard" onSubmit={handleSubmit}>
          <div className="fields">
            <div className="field">
              <label htmlFor="postTitle">Job title</label>
              <input id="postTitle" required value={values.title} onChange={handleChange("title")} placeholder="e.g. Barista" />
            </div>
            <div className="field">
              <label htmlFor="postCompany">Company</label>
              <input id="postCompany" required value={values.company} onChange={handleChange("company")} placeholder="Company name" />
            </div>
            <div className="field">
              <label htmlFor="postLocation">Location</label>
              <input id="postLocation" required value={values.location} onChange={handleChange("location")} placeholder="e.g. Toronto, ON" />
            </div>
            <div className="field">
              <label htmlFor="postType">Job type</label>
              <select id="postType" required value={values.type} onChange={handleChange("type")}>
                <option value="">Select job type</option>
                <option>One-day</option>
                <option>Part-time</option>
                <option>Full-time</option>
              </select>
            </div>
            <div className="field">
              <label htmlFor="postCategory">Category</label>
              <select id="postCategory" required value={values.category} onChange={handleChange("category")}>
                <option value="">Select category</option>
                <option>Food service</option>
                <option>Retail</option>
                <option>Warehouse</option>
                <option>Hospitality</option>
                <option>Office</option>
                <option>Events</option>
              </select>
            </div>
            <div className="field">
              <label htmlFor="postPay">Pay</label>
              <input id="postPay" required value={values.pay} onChange={handleChange("pay")} placeholder="e.g. $17.60–$19.00/hr" />
            </div>
            <div className="field">
              <label htmlFor="postStart">Start date</label>
              <input id="postStart" type="date" required value={values.startDate} onChange={handleChange("startDate")} />
            </div>
            <div className="field">
              <label htmlFor="postDeadline">Apply by</label>
              <input id="postDeadline" type="date" required value={values.applyBy} onChange={handleChange("applyBy")} />
            </div>
            <div className="field full">
              <label htmlFor="postSchedule">Schedule</label>
              <input id="postSchedule" placeholder="e.g. Evenings and weekends, 20 hours a week" value={values.schedule} onChange={handleChange("schedule")} />
            </div>
            <div className="field full">
              <label htmlFor="postImage">Company logo or job photo</label>
              <input id="postImage" type="file" accept="image/*" onChange={handleChange("image")} />
            </div>
            <div className="field full">
              <label htmlFor="postDescription">Description</label>
              <textarea id="postDescription" required placeholder="Describe the work and responsibilities" value={values.description} onChange={handleChange("description")}></textarea>
            </div>
            <div className="field full">
              <label htmlFor="postRequirements">Requirements</label>
              <textarea id="postRequirements" required placeholder="Describe experience or skills needed" value={values.requirements} onChange={handleChange("requirements")}></textarea>
            </div>
          </div>

          <label className="checkrow">
            <input id="postAbroad" type="checkbox" checked={values.abroad} onChange={handleChange("abroad")} />
            Open to applicants outside Canada
          </label>
          {values.error && <p className="form-error">{values.error}</p>}
          <button type="submit" className="btn mt-3">{id ? "Save changes" : "Publish job"}</button>
        </form>

        <aside className="card help">
          <h2 data-template-id="posting-help-title" className="canva-text" style={headingStyle}>
            Listing preview
          </h2>
          <p data-template-id="posting-help-copy" className="canva-text soft" style={bodyTextStyle}>
            Your listing will appear in Find Jobs. Enable “Open to applicants outside Canada” to welcome applicants worldwide.
          </p>
          <div className="tag blue inline-block">Visible after publishing</div>
          <p className="soft text-sm mt-4 mb-0">Changed your mind? <Link to="/jobs">Back to Find Jobs</Link></p>
        </aside>

      </div>
    </section>
  );
}