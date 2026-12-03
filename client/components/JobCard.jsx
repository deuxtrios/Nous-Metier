import React from "react";
import { Link } from "react-router-dom";

export default function JobCard({ job }) {
  return (
    <article className="card jobcard">
      <div className="jobcard-top">
        {/* the job picture comes from MongoDB */}
        <img className="jobcard-img" src={"/api/jobs/photo/" + job._id} alt={job.company + " logo"} width="52" height="52" />
        <div>
          <h3>{job.title}</h3>
          <p className="company">{job.company}</p>
        </div>
      </div>

      <p className="place">{job.location}</p>

      <div className="tags">
        <span className="tag">{job.type}</span>
        <span className="tag">{job.category}</span>
        {job.abroad && <span className="tag teal">Open to applicants abroad</span>}
      </div>

      <p>{job.description}</p>

      <div className="bottom">
        <span className="pay">{job.pay}</span>
        <Link to={"/jobs/" + job._id} className="btn small" aria-label={"View job: " + job.title}>View job</Link>
      </div>
    </article>
  );
}
