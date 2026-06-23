import { useParams } from "react-router-dom";
import jobs from "../data/jobs";

function JobDetails() {
  const { id } = useParams();

  const job = jobs.find(
    (job) => job.id === parseInt(id)
  );

  if (!job) {
    return <h2>Job Not Found</h2>;
  }

  return (
    <div style={{ padding: "30px" }}>
      <h1>{job.role}</h1>

      <p>
        <strong>Company:</strong> {job.company}
      </p>

      <p>
        <strong>Location:</strong> {job.location}
      </p>

      <p>
        <strong>Salary:</strong> {job.salary}
      </p>
      <p>
  <strong>Job Type:</strong> {job.jobType}
</p>

<p>
  <strong>Experience Required:</strong> {job.experience}
</p>

<p>
  <strong>Posted:</strong> {job.postedDate}
</p>

<p>
  <strong>Skills Required:</strong>
</p>

<ul>
  {job.skills?.map((skill, index) => (
    <li key={index}>{skill}</li>
  ))}
</ul>

      <p>
        <strong>Description:</strong> {job.description}
      </p>
    </div>
  );
}

export default JobDetails;