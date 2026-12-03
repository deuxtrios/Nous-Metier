import React, { useState, useEffect } from "react";
import { Link, useParams, useNavigate, useLocation } from "react-router-dom";
import { list, read, remove } from "./api/api-job";
import auth from "./lib/auth-helper";
import JobCard from "../components/JobCard";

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


/* =========================================================
   Find Jobs  (list + search + filters)
   ========================================================= */
export default function FindJobs() {
  const PAGE_SIZE = 4;
  // search words sent from the home page (if any)
  const start = useLocation().state || {};
  const [values, setValues] = useState({
    keyword: start.keyword || "",
    location: start.location || "",
    type: start.type || "",
    category: start.category || "",
    abroad: false,
    types: []
  });
  const [page, setPage] = useState(1);
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    const abortController = new AbortController();
    const signal = abortController.signal;
    list(signal).then((data) => {
      if (data && !data.error) setJobs(data);
    });
    return () => abortController.abort();
  }, []);

  const handleChange = name => event => {
    const value = event.target.type === "checkbox" ? event.target.checked : event.target.value;
    setValues({ ...values, [name]: value });
    setPage(1);
  };

  const handleTypeCheck = event => {
    const { value, checked } = event.target;
    const types = checked ? [...values.types, value] : values.types.filter(t => t !== value);
    setValues({ ...values, types });
    setPage(1);
  };

  const clearFilters = () => {
    setValues({ keyword: "", location: "", type: "", category: "", abroad: false, types: [] });
    setPage(1);
  };

  const results = jobs.filter(job => {
    const text = (job.title + " " + job.description + " " + job.category).toLowerCase();
    return (!values.keyword || text.includes(values.keyword.toLowerCase()))
      && (!values.location || job.location.toLowerCase().includes(values.location.toLowerCase()))
      && (!values.type || job.type === values.type)
      && (!values.category || job.category === values.category)
      && (!values.abroad || job.abroad)
      && (!values.types.length || values.types.includes(job.type));
  });

  const pages = Math.max(1, Math.ceil(results.length / PAGE_SIZE));
  const shown = results.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <section id="jobs" className="page active" aria-label="Find Jobs">

      <div className="pageintro">
        <span className="eyebrow">DISCOVER OPPORTUNITIES</span>
        <h1 data-template-id="jobs-title" className="canva-text">
          Find Jobs
        </h1>
        <p data-template-id="jobs-subtitle" className="canva-text" style={bodyTextStyle}>
          Find the right opportunity for your schedule and location.
        </p>
      </div>

      <form id="jobsSearch" className="searchbox card" role="search" onSubmit={e => e.preventDefault()}>
        <div>
          <label htmlFor="jobsKeyword">Keyword</label>
          <input id="jobsKeyword" placeholder="Job title or keyword" value={values.keyword} onChange={handleChange("keyword")} />
        </div>
        <div>
          <label htmlFor="jobsLocation">Location</label>
          <input id="jobsLocation" placeholder="City or province" value={values.location} onChange={handleChange("location")} />
        </div>
        <div>
          <label htmlFor="jobsType">Job type</label>
          <select id="jobsType" value={values.type} onChange={handleChange("type")}>
            <option value="">All types</option>
            <option>One-day</option>
            <option>Part-time</option>
            <option>Full-time</option>
          </select>
        </div>
        <button type="submit" className="btn">Search jobs</button>
      </form>

      <div className="jobs-layout">

        <aside className="sidebar card" aria-label="Job filters">
          <h2 data-template-id="filters-heading" className="canva-text" style={headingStyle}>
            Filters
          </h2>

          <div className="filter-group">
            <strong>Job type</strong>
            <label className="checkrow"><input type="checkbox" name="filterType" value="One-day" checked={values.types.includes("One-day")} onChange={handleTypeCheck} />One-day</label>
            <label className="checkrow"><input type="checkbox" name="filterType" value="Part-time" checked={values.types.includes("Part-time")} onChange={handleTypeCheck} />Part-time</label>
            <label className="checkrow"><input type="checkbox" name="filterType" value="Full-time" checked={values.types.includes("Full-time")} onChange={handleTypeCheck} />Full-time</label>
          </div>

          <div className="filter-group">
            <label htmlFor="filterCategory">Category</label>
            <select id="filterCategory" value={values.category} onChange={handleChange("category")}>
              <option value="">All categories</option>
              <option>Food service</option>
              <option>Retail</option>
              <option>Warehouse</option>
              <option>Hospitality</option>
              <option>Office</option>
              <option>Events</option>
            </select>
          </div>

          <div className="filter-group">
            <label htmlFor="filterPay">Minimum pay</label>
            <input id="filterPay" type="number" min="0" placeholder="e.g. 17" />
          </div>

          <div className="filter-group">
            <label className="checkrow"><input id="filterAbroad" type="checkbox" checked={values.abroad} onChange={handleChange("abroad")} />Open to applicants abroad</label>
            <button type="button" id="clearFilters" className="linkbtn" onClick={clearFilters}>Clear filters</button>
          </div>
        </aside>

        <div className="results">
          <div className="sectionhead mt-0">
            <h2 id="resultCount" aria-live="polite">{results.length} jobs found</h2>
          </div>

          <div id="resultsGrid" className="jobgrid">
            {shown.map(job => <JobCard key={job._id} job={job} />)}
          </div>
          <p id="noResults" className="card p-7 soft" hidden={results.length > 0}>No matching jobs. Try clearing your filters.</p>

          <div className="pagination">
            <button type="button" id="prevPage" disabled={page === 1} onClick={() => setPage(page - 1)}>Previous</button>
            <span id="pageIndicator" aria-live="polite">{page} / {pages}</span>
            <button type="button" id="nextPage" disabled={page === pages} onClick={() => setPage(page + 1)}>Next</button>
          </div>
        </div>

      </div>
    </section>
  );
}


/* =========================================================
   Job Detail  (suggested route: /jobs/:id)
   ========================================================= */
export function JobDetail() {
  const { id } = useParams();
  const [saved, setSaved] = useState(false);
  const [job, setJob] = useState(null);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const jwt = auth.isAuthenticated();

  useEffect(() => {
    const abortController = new AbortController();
    const signal = abortController.signal;
    read({ jobId: id }, signal).then((data) => {
      if (data && data.error) setError(data.error);
      else if (data) setJob(data);
    });
    return () => abortController.abort();
  }, [id]);

  const deleteJob = () => {
    if (!window.confirm("Delete this job?")) return;
    remove({ jobId: id }, { t: jwt.token }).then((data) => {
      if (data && !data.error) navigate("/jobs");
    });
  };

  if (!job) {
    return (
      <section className="page active">
        <Link to="/jobs" className="back">← Back to jobs</Link>
        <p className="card p-7 soft">{error ? "Job not found." : "Loading..."}</p>
      </section>
    );
  }

  return (
    <section id="detail" className="page active" aria-label="Job detail">

      <Link to="/jobs" className="back">← Back to jobs</Link>

      <div className="detail-layout">

        <article className="card detail-main">
          <div className="flex gap-4 items-center">
            <img className="company-logo" src={"/api/jobs/photo/" + job._id} alt={job.company} width="64" height="64" />
            <div>
              <h1 id="detailTitle" className="text-3xl mb-1">{job.title}</h1>
              <p id="detailCompany" className="soft mb-0">{job.company}</p>
            </div>
          </div>

          <p id="detailLocation" className="soft mt-4">{job.location}</p>
          <div id="detailTags" className="tags">
            <span className="tag">{job.type}</span>
            <span className="tag">{job.category}</span>
          </div>
          <p id="abroadBadge" className="tag blue inline-block mt-4" hidden={!job.abroad}>Open to applicants outside Canada</p>

          <section>
            <h2 data-template-id="about-job-heading" className="canva-text" style={headingStyle}>
              About the job
            </h2>
            <p id="detailDescription">{job.description}</p>
          </section>

          <section>
            <h2 data-template-id="requirements-heading" className="canva-text" style={headingStyle}>
              Requirements
            </h2>
            <p id="detailRequirements">{job.requirements}</p>
          </section>

          <section>
            <h2 data-template-id="schedule-heading" className="canva-text" style={headingStyle}>
              Schedule
            </h2>
            <p id="detailSchedule">{job.schedule || "Flexible"}</p>
          </section>
        </article>

        <aside className="card detail-side">
          <span className="eyebrow">JOB OVERVIEW</span>
          <h2 id="detailPay" className="mt-3">{job.pay}</h2>

          <div className="profile-row">
            <strong>Start date</strong>
            <span id="detailStart">{job.startDate ? new Date(job.startDate).toLocaleDateString("en-CA", { timeZone: "UTC" }) : "Flexible"}</span>
          </div>
          <div className="profile-row">
            <strong>Apply-by date</strong>
            <span id="detailDeadline">{job.applyBy ? new Date(job.applyBy).toLocaleDateString("en-CA", { timeZone: "UTC" }) : "Open"}</span>
          </div>

          <Link to={`/jobs/${job._id}/apply`} id="applyButton" className="btn">Apply now</Link>
          <button type="button" id="saveButton" className="btn secondary" aria-pressed={saved} onClick={() => setSaved(!saved)}>
            <span id="saveText">{saved ? "Saved job" : "Save job"}</span>
          </button>

          {jwt && job.postedBy === jwt.user._id && (
            <div className="flex gap-2 mt-4">
              <Link to={`/jobs/${job._id}/edit`} className="btn quiet">Edit job</Link>
              <button type="button" className="btn quiet" onClick={deleteJob}>Delete</button>
            </div>
          )}
        </aside>

      </div>
    </section>
  );
}


/* =========================================================
   Apply  (suggested route: /jobs/:id/apply)
   ========================================================= */
export function ApplyJob() {
  const { id } = useParams();
  const [job, setJob] = useState({ title: "", company: "", location: "", type: "", category: "" });

  useEffect(() => {
    const abortController = new AbortController();
    const signal = abortController.signal;
    read({ jobId: id }, signal).then((data) => {
      if (data && !data.error) setJob(data);
    });
    return () => abortController.abort();
  }, [id]);

  return (
    <section id="apply" className="page active" aria-label="Apply">

      <Link to={`/jobs/${id}`} className="back" id="applyBack">← Back to job</Link>

      <div className="pageintro">
        <h1 data-template-id="apply-title" className="canva-text">
          Apply for this job
        </h1>
        <p data-template-id="apply-subtitle" className="canva-text" style={bodyTextStyle}>
          Share your details with the employer.
        </p>
      </div>

      <div className="form-layout">

        <form id="applyForm" className="card formcard" onSubmit={e => e.preventDefault()}>
          <div className="fields">
            <div className="field">
              <label htmlFor="appName">Full name</label>
              <input id="appName" required placeholder="Full name" autoComplete="name" />
            </div>
            <div className="field">
              <label htmlFor="appEmail">Email</label>
              <input id="appEmail" type="email" required placeholder="you@example.com" autoComplete="email" />
            </div>
            <div className="field">
              <label htmlFor="appCountry">Country you live in</label>
              <input id="appCountry" required placeholder="Country" />
            </div>
            <div className="field">
              <label htmlFor="appAvailable">Available from</label>
              <input id="appAvailable" type="date" required />
            </div>
            <div className="field full">
              <label htmlFor="appResume">Resume link</label>
              <input id="appResume" type="url" required placeholder="https://" />
            </div>
            <div className="field full">
              <label htmlFor="appMessage">Message</label>
              <textarea id="appMessage" required placeholder="Briefly introduce yourself"></textarea>
            </div>
          </div>

          <label className="checkrow">
            <input type="checkbox" id="appConsent" required />
            I confirm that my information may be shared with this job's employer to review my application.
          </label>
          <button type="submit" className="btn mt-4">Submit application</button>
        </form>

        <aside className="card help">
          <span className="eyebrow">YOU'RE APPLYING TO</span>
          <h2 id="applyJobTitle" className="mt-3">{job.title}</h2>
          <p id="applyJobCompany" className="soft">{job.company} · {job.location}</p>
          <div id="applyJobTags" className="tags">
            <span className="tag">{job.type}</span>
            <span className="tag">{job.category}</span>
          </div>
        </aside>

      </div>
    </section>
  );
}