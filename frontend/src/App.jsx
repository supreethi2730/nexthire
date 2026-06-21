import { useState, useEffect } from "react";
import axios from "axios";

const API = "http://localhost:5000";

export default function App() {
  const [user, setUser] = useState(null);
  const [jobs, setJobs] = useState([]);

  const [auth, setAuth] = useState({ email: "", password: "" });

  const [job, setJob] = useState({
    title: "",
    company: "",
    salary: ""
  });

  useEffect(() => {
    loadJobs();
  }, []);

  const loadJobs = async () => {
    const res = await axios.get(`${API}/jobs`);
    setJobs(res.data);
  };

  const register = async () => {
    const res = await axios.post(`${API}/register`, auth);
    alert(res.data.message);
  };

  const login = async () => {
    const res = await axios.post(`${API}/login`, auth);

    alert(res.data.message);

    if (res.data.user) {
      setUser(res.data.user);
    }
  };

  const addJob = async () => {
    await axios.post(`${API}/jobs`, job);
    setJob({ title: "", company: "", salary: "" });
    loadJobs();
  };

  const applyJob = async (id) => {
    await axios.post(`${API}/apply`, {
      jobId: id,
      userEmail: user.email
    });

    alert("Applied Successfully");
  };

  return (
    <div style={{ fontFamily: "Arial", padding: 20 }}>
      <h1>🚀 NextHire Job Portal</h1>

      {!user ? (
        <div>
          <h2>Login / Register</h2>

          <input
            placeholder="Email"
            onChange={(e) =>
              setAuth({ ...auth, email: e.target.value })
            }
          />

          <input
            type="password"
            placeholder="Password"
            onChange={(e) =>
              setAuth({ ...auth, password: e.target.value })
            }
          />

          <button onClick={login}>Login</button>
          <button onClick={register}>Register</button>
        </div>
      ) : (
        <div>
          <h3>Welcome {user.email}</h3>

          <h2>Post Job</h2>

          <input
            placeholder="Title"
            value={job.title}
            onChange={(e) =>
              setJob({ ...job, title: e.target.value })
            }
          />

          <input
            placeholder="Company"
            value={job.company}
            onChange={(e) =>
              setJob({ ...job, company: e.target.value })
            }
          />

          <input
            placeholder="Salary"
            value={job.salary}
            onChange={(e) =>
              setJob({ ...job, salary: e.target.value })
            }
          />

          <button onClick={addJob}>Post Job</button>

          <h2>Available Jobs</h2>

          {jobs.map((j) => (
            <div key={j.id} style={{ border: "1px solid black", margin: 10, padding: 10 }}>
              <h3>{j.title}</h3>
              <p>{j.company}</p>
              <p>{j.salary}</p>

              <button onClick={() => applyJob(j.id)}>
                Apply
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}