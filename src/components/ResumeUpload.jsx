import { useState } from "react";

function ResumeUpload() {
  const [resume, setResume] = useState(null);

  const handleUpload = (e) => {
    setResume(e.target.files[0]);
  };

  return (
    <div className="resume-upload">

      <h2>Upload Resume</h2>

      <input
        type="file"
        accept=".pdf,.doc,.docx"
        onChange={handleUpload}
      />

      {resume && (
        <p>
          Uploaded:
          {" "}
          {resume.name}
        </p>
      )}

    </div>
  );
}

export default ResumeUpload;