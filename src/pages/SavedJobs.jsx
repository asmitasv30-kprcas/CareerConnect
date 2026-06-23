import { useEffect, useState } from "react";

function SavedJobs() {
  const [savedJobs, setSavedJobs] = useState([]);

  useEffect(() => {
    const jobs =
      JSON.parse(localStorage.getItem("savedJobs")) || [];

    setSavedJobs(jobs);
  }, []);

  const removeJob = (id) => {
    const updatedJobs = savedJobs.filter(
      (job) => job.id !== id
    );

    setSavedJobs(updatedJobs);

    localStorage.setItem(
      "savedJobs",
      JSON.stringify(updatedJobs)
    );
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Saved Jobs</h1>

      {savedJobs.length === 0 ? (
        <h3>No Saved Jobs Yet</h3>
      ) : (
        savedJobs.map((job) => (
          <div key={job.id}>
            <h2>{job.role}</h2>

            <p>{job.company}</p>

            <p>{job.location}</p>

            <button
              onClick={() => removeJob(job.id)}
            >
              Remove
            </button>

            <hr />
          </div>
        ))
      )}
    </div>
  );
}

export default SavedJobs;