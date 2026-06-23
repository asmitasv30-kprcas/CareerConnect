import { Link } from "react-router-dom";
import "../styles/JobCard.css";

function JobCard({ job }) {
  const saveJob = () => {
    const savedJobs =
      JSON.parse(localStorage.getItem("savedJobs")) || [];

    const alreadyExists = savedJobs.find(
      (savedJob) => savedJob.id === job.id
    );

    if (!alreadyExists) {
      savedJobs.push(job);

      localStorage.setItem(
        "savedJobs",
        JSON.stringify(savedJobs)
      );

      alert("Job Saved Successfully!");
    } else {
      alert("Job Already Saved!");
    }
  };

  return (
    <div className="job-card">

      <div className="company-header">

        <img
          src={job.logo}
          alt={job.company}
          className="company-logo"
        />

        <div>
          <h2>{job.role}</h2>

          <div className="company-name">
            {job.company}
          </div>
        </div>

      </div>

      <p className="job-info">
        Location: {job.location}
      </p>

      <p className="job-info">
        Salary: {job.salary}
      </p>

      <span className="job-badge">
        {job.jobType}
      </span>

      <p>
        <strong>Experience:</strong> {job.experience}
      </p>

      <p>
        <strong>Posted:</strong> {job.postedDate}
      </p>

      <p>
        <strong>Skills Required:</strong>
      </p>

      <div className="skills-container">
        {job.skills?.map((skill, index) => (
          <span
            key={index}
            className="skill-tag"
          >
            {skill}
          </span>
        ))}
      </div>

      <div className="button-group">

        <Link to={`/job/${job.id}`}>
          <button className="details-btn">
            View Details
          </button>
        </Link>

        <button
          className="save-btn"
          onClick={saveJob}
        >
          Save Job
        </button>

        <a
          href={job.applyLink}
          target="_blank"
          rel="noreferrer"
        >
          <button className="apply-btn">
            Apply Now
          </button>
        </a>

      </div>

    </div>
  );
}

export default JobCard;