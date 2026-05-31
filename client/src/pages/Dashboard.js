import { useEffect, useState } from "react";
import API from "../api";

export default function Dashboard() {
  const [jobs, setJobs] = useState([]);
  const [filteredJobs, setFilteredJobs] = useState([]);

  const [companyName, setCompanyName] = useState("");
  const [role, setRole] = useState("");
  const [status, setStatus] = useState("Applied");
  const [interviewDate, setInterviewDate] = useState("");

  const [filterStatus, setFilterStatus] = useState("All");
  const [search, setSearch] = useState("");

  const fetchJobs = async () => {
    try {
      const res = await API.get("/jobs");
      setJobs(res.data);
      setFilteredJobs(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  useEffect(() => {
    let result = jobs;

    if (filterStatus !== "All") {
      result = result.filter((job) => job.status === filterStatus);
    }

    if (search) {
      result = result.filter(
        (job) =>
          job.companyName.toLowerCase().includes(search.toLowerCase()) ||
          job.role.toLowerCase().includes(search.toLowerCase())
      );
    }

    setFilteredJobs(result);
  }, [filterStatus, search, jobs]);

  const addJob = async () => {
    try {
      await API.post("/jobs", {
        companyName,
        role,
        status,
        interviewDate
      });

      setCompanyName("");
      setRole("");
      setStatus("Applied");
      setInterviewDate("");

      fetchJobs();
    } catch (error) {
      console.log(error);
    }
  };

  const deleteJob = async (id) => {
    await API.delete(`/jobs/${id}`);
    fetchJobs();
  };

  const logout = () => {
    localStorage.removeItem("token");
    window.location.href = "/";
  };

  const getColor = (status) => {
    switch (status) {
      case "Applied":
        return "#3498db";
      case "Interview":
        return "#f39c12";
      case "Offer":
        return "#27ae60";
      case "Rejected":
        return "#e74c3c";
      default:
        return "#555";
    }
  };

  return (
    <div
      style={{
        padding: "30px",
        fontFamily: "Arial",
        background: "#f5f7fa",
        minHeight: "100vh"
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: "20px"
        }}
      >
        <h1>💼 Job Application Tracker</h1>

        <button onClick={logout}>Logout</button>
      </div>

      {/* STATS */}

      <div
        style={{
          display: "flex",
          gap: "15px",
          marginBottom: "30px"
        }}
      >
        <div style={cardStyle}>
          <h3>{jobs.length}</h3>
          <p>Total Applications</p>
        </div>

        <div style={cardStyle}>
          <h3>{jobs.filter((j) => j.status === "Interview").length}</h3>
          <p>Interviews</p>
        </div>

        <div style={cardStyle}>
          <h3>{jobs.filter((j) => j.status === "Offer").length}</h3>
          <p>Offers</p>
        </div>

        <div style={cardStyle}>
          <h3>{jobs.filter((j) => j.status === "Rejected").length}</h3>
          <p>Rejected</p>
        </div>
      </div>

      {/* FORM */}

      <div
        style={{
          background: "white",
          padding: "20px",
          borderRadius: "10px",
          marginBottom: "20px"
        }}
      >
        <h2>Add Job Application</h2>

        <input
          placeholder="Company Name"
          value={companyName}
          onChange={(e) => setCompanyName(e.target.value)}
          style={inputStyle}
        />

        <input
          placeholder="Role"
          value={role}
          onChange={(e) => setRole(e.target.value)}
          style={inputStyle}
        />

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          style={inputStyle}
        >
          <option>Applied</option>
          <option>Interview</option>
          <option>Offer</option>
          <option>Rejected</option>
        </select>

        <input
          type="date"
          value={interviewDate}
          onChange={(e) => setInterviewDate(e.target.value)}
          style={inputStyle}
        />

        <button onClick={addJob}>Add Job</button>
      </div>

      {/* FILTERS */}

      <div
        style={{
          display: "flex",
          gap: "10px",
          marginBottom: "20px"
        }}
      >
        <input
          placeholder="Search Company / Role"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={inputStyle}
        />

        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          style={inputStyle}
        >
          <option>All</option>
          <option>Applied</option>
          <option>Interview</option>
          <option>Offer</option>
          <option>Rejected</option>
        </select>
      </div>

      {/* JOB LIST */}

      {filteredJobs.map((job) => (
        <div
          key={job._id}
          style={{
            background: "white",
            marginBottom: "15px",
            padding: "20px",
            borderRadius: "10px",
            borderLeft: `8px solid ${getColor(job.status)}`
          }}
        >
          <h3>{job.companyName}</h3>

          <p>
            <strong>Role:</strong> {job.role}
          </p>

          <p>
            <strong>Status:</strong>{" "}
            <span style={{ color: getColor(job.status) }}>
              {job.status}
            </span>
          </p>

          {job.interviewDate && (
            <p>
              <strong>Interview:</strong> {job.interviewDate}
            </p>
          )}

          <button onClick={() => deleteJob(job._id)}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

const cardStyle = {
  background: "white",
  padding: "20px",
  borderRadius: "10px",
  flex: 1,
  textAlign: "center"
};

const inputStyle = {
  display: "block",
  width: "100%",
  padding: "10px",
  marginBottom: "10px"
};