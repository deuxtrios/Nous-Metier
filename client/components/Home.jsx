import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { list } from "../src/api/api-job";
import JobCard from "./JobCard";

// design photos are saved in client/public/images (free photos from pexels.com)
// job pictures are different: they are saved in MongoDB with each job

// the categories shown on the home page
const categories = [
  { name: "Food service", img: "/images/cat-food-service.jpg", alt: "Barista making coffee in a cafe" },
  { name: "Retail", img: "/images/cat-retail.jpg", alt: "Store worker arranging clothes" },
  { name: "Warehouse", img: "/images/cat-warehouse.jpg", alt: "Workers moving boxes in a warehouse" },
  { name: "Hospitality", img: "/images/cat-hospitality.jpg", alt: "Smiling customer service team" },
  { name: "Office", img: "/images/cat-office.jpg", alt: "Office team shaking hands at a meeting" },
  { name: "Events", img: "/images/cat-events.jpg", alt: "Volunteers setting up an event" },
];

const Home = () => {
  const [jobs, setJobs] = useState([]);
  const [values, setValues] = useState({ keyword: "", location: "" });
  const navigate = useNavigate();

  useEffect(() => {
    const abortController = new AbortController();
    const signal = abortController.signal;
    list(signal).then((data) => {
      if (data && !data.error) setJobs(data);
    });
    return () => abortController.abort();
  }, []);

  const handleChange = name => event => {
    setValues({ ...values, [name]: event.target.value });
  };

  // go to the Find Jobs page and send the search words with it
  const handleSearch = (e) => {
    e.preventDefault();
    navigate("/jobs", { state: values });
  };

  // count how many jobs are in a category
  const countJobs = (name) => jobs.filter(job => job.category === name).length;

  return (
    <section id="home" className="page active" aria-label="Home">

      {/* top hero */}
      <div className="band hero-band">
        <div className="hero">
          <div>
            <span className="eyebrow">Canadian jobs · open to everyone</span>
            <p>New jobs are added every week!</p>
            <h1>
              Find work that <span>fits your life</span>, in Canada or from anywhere
            </h1>
            <p>
              One-day gigs, part-time shifts and full-time careers. Search, apply and get hired, whether you live in Canada or abroad.
            </p>

            <form className="hero-search" role="search" onSubmit={handleSearch}>
              <div>
                <label htmlFor="homeKeyword">Job title or keyword</label>
                <input id="homeKeyword" placeholder="Job title or keyword" value={values.keyword} onChange={handleChange("keyword")} />
              </div>
              <div>
                <label htmlFor="homeLocation">City or province</label>
                <input id="homeLocation" placeholder="City or province" value={values.location} onChange={handleChange("location")} />
              </div>
              <button className="btn" type="submit">Search jobs</button>
            </form>

            <div className="chips">
              <span>Popular:</span>
              <Link className="chip" to="/jobs" state={{ keyword: "Barista" }}>Barista</Link>
              <Link className="chip" to="/jobs" state={{ keyword: "Warehouse" }}>Warehouse</Link>
              <Link className="chip" to="/jobs" state={{ type: "Part-time" }}>Part-time</Link>
              <Link className="chip" to="/jobs" state={{ type: "One-day" }}>One-day</Link>
            </div>
          </div>

          <div className="hero-art">
            <img
              className="hero-photo big"
              src="/images/hero-cafe.jpg"
              width="560"
              height="450"
              alt="Smiling cafe worker holding a fresh pastry"
            />
            <img
              className="hero-photo small"
              src="/images/hero-warehouse.jpg"
              width="300"
              height="230"
              loading="lazy"
              alt="Warehouse worker holding a tablet"
            />

            <div className="float-card one">
              <span className="dot-icon orange" aria-hidden="true">N</span>
              <div>
                <strong>{jobs.length} jobs open now</strong>
                <small>New jobs every week</small>
              </div>
            </div>

            <div className="float-card two">
              <span className="dot-icon" aria-hidden="true">✓</span>
              <div>
                <strong>Apply from anywhere</strong>
                <small>Many jobs are open to applicants abroad</small>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* three reasons to use the site */}
      <div className="perks">
        <article className="card perk">
          <span className="dot-icon orange" aria-hidden="true">1</span>
          <div>
            <h2>Work on your schedule</h2>
            <p>One-day, part-time and full-time jobs in one place.</p>
          </div>
        </article>
        <article className="card perk">
          <span className="dot-icon" aria-hidden="true">2</span>
          <div>
            <h2>Open to the world</h2>
            <p>See which employers welcome applicants living outside Canada.</p>
          </div>
        </article>
        <article className="card perk">
          <span className="dot-icon orange" aria-hidden="true">3</span>
          <div>
            <h2>Free for job seekers</h2>
            <p>Create an account, save jobs and apply at no cost.</p>
          </div>
        </article>
      </div>

      {/* categories with photos */}
      <div className="sectionhead">
        <div>
          <span className="eyebrow">Explore</span>
          <h2>Browse by category</h2>
        </div>
        <Link to="/jobs" className="btn secondary small">All jobs</Link>
      </div>

      <div className="categories">
        {categories.map(cat => (
          <Link key={cat.name} className="category" to="/jobs" state={{ category: cat.name }}>
            <img src={cat.img} width="380" height="210" loading="lazy" alt={cat.alt} />
            <span>
              {cat.name}
              <small>{countJobs(cat.name)} open {countJobs(cat.name) === 1 ? "job" : "jobs"}</small>
            </span>
          </Link>
        ))}
      </div>

      {/* newest jobs from the database */}
      <div className="sectionhead">
        <div>
          <span className="eyebrow">Just posted</span>
          <h2>Latest jobs</h2>
        </div>
        <Link to="/jobs" className="btn secondary small">View all jobs</Link>
      </div>

      <div id="latestJobs" className="jobgrid">
        {jobs.slice(0, 6).map(job => <JobCard key={job._id} job={job} />)}
        {jobs.length === 0 && <p className="soft">No jobs posted yet.</p>}
      </div>

      {/* how it works */}
      <div className="band steps-band">
        <div className="steps">
          <img src="/images/how-it-works.jpg" width="560" height="440" loading="lazy" alt="Young woman smiling while looking for jobs on her laptop" />
          <div>
            <span className="eyebrow">How it works</span>
            <h2>Get hired in three simple steps</h2>
            <ol>
              <li>
                <b aria-hidden="true">1</b>
                <div>
                  <h3>Create your free account</h3>
                  <p>Sign up as a job seeker in less than a minute.</p>
                </div>
              </li>
              <li>
                <b aria-hidden="true">2</b>
                <div>
                  <h3>Find the right job</h3>
                  <p>Search by keyword, city, job type or category.</p>
                </div>
              </li>
              <li>
                <b aria-hidden="true">3</b>
                <div>
                  <h3>Apply and get hired</h3>
                  <p>Send your application and track it from your dashboard.</p>
                </div>
              </li>
            </ol>
            <Link className="btn" to="/signup">Create free account</Link>
          </div>
        </div>
      </div>

      {/* employer section */}
      <div className="band employer-band">
        <div className="employer">
          <div>
            <span className="eyebrow">For employers</span>
            <h2>Find great people for your team</h2>
            <p>Post a job in minutes and reach job seekers in Canada and around the world.</p>
            <ul>
              <li>Add your company logo and job details</li>
              <li>Choose one-day, part-time or full-time</li>
              <li>Edit or remove your posting at any time</li>
            </ul>
            <Link className="btn" to="/post-job">Post a job</Link>
          </div>
          <img src="/images/employers.jpg" width="560" height="380" loading="lazy" alt="Employer shaking hands with a new team member" />
        </div>
      </div>

    </section>
  );
};

export default Home;
