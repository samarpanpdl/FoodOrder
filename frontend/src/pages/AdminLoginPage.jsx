import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { API, activateAdminSession, getAdminToken } from "../session";

function AdminLoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    if (getAdminToken()) {
      navigate("/admin/dashboard");
    }
  }, [navigate]);

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const response = await axios.post(`${API}/admin/token/`, { username, password });
      activateAdminSession(response.data.access);
      navigate("/admin/dashboard");
    } catch {
      setError("Admin login failed.");
    }
  };

  return (
    <section className="panel">
      <h2>Admin Login</h2>
      <p className="muted">Sign in to monitor active table orders.</p>
      {error ? <p className="error">{error}</p> : null}
      <form className="form-row" onSubmit={onSubmit}>
        <input value={username} onChange={(e) => setUsername(e.target.value)} placeholder="Username" required />
        <input
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          type="password"
          placeholder="Password"
          required
        />
        <button type="submit">Login</button>
        <button className="button-secondary" type="button" onClick={() => navigate("/")}>
          Back
        </button>
      </form>
    </section>
  );
}

export default AdminLoginPage;
