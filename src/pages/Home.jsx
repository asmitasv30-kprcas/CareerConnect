import { useState } from "react";
import jobs from "../data/jobs";
import JobCard from "../components/JobCard";
import SearchBar from "../components/SearchBar";
import FilterBar from "../components/FilterBar";
import Hero from "../components/Hero";
import "../styles/Home.css";
import ResumeUpload from "../components/ResumeUpload";

function Home() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedLocation, setSelectedLocation] = useState("");

  const filteredJobs = jobs.filter((job) => {
    const matchesSearch = job.role
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesLocation =
      selectedLocation === "" ||
      job.location === selectedLocation;

    return matchesSearch && matchesLocation;
  });

  const totalJobs = jobs.length;

  const savedJobs =
    JSON.parse(localStorage.getItem("savedJobs")) || [];

  const totalSavedJobs = savedJobs.length;

  const totalLocations = [
    ...new Set(jobs.map((job) => job.location)),
  ].length;

  return (
    <div className="container">
      <h1 id="jobs" className="section-title">
            
        </h1>

      {/* Hero Section */}
      <Hero />
      

      {/* Dashboard */}
      <div className="dashboard">

        <div className="stat-card">
          <h2>{totalJobs}</h2>
          <p>Total Jobs</p>
        </div>

        <div className="stat-card">
          <h2>{totalSavedJobs}</h2>
          <p>Saved Jobs</p>
        </div>

        <div className="stat-card">
          <h2>{totalLocations}</h2>
          <p>Locations</p>
        </div>

      </div>

      {/* Search and Filter */}
      <div className="controls">

        <SearchBar
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
        />

        <FilterBar
          selectedLocation={selectedLocation}
          setSelectedLocation={setSelectedLocation}
        />

      </div>

      {/* Job Listings */}
      <h1 className="section-title">
        Available Jobs
      </h1>

      {filteredJobs.length > 0 ? (
        <div className="jobs-grid">
          {filteredJobs.map((job) => (
            <JobCard
              key={job.id}
              job={job}
            />
          ))}
        </div>
      ) : (
        <h2 className="no-jobs">
          No Jobs Found
        </h2>
      )}
      <ResumeUpload />

    </div>
  );
}

export default Home;