import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { API, activateCustomerSession, getCustomerToken } from "../session";

function CustomerLoginPage() {
  const [tableCode, setTableCode] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    if (getCustomerToken()) {
      navigate("/customer/home");
    }
  }, [navigate]);

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const response = await axios.post(`${API}/table-auth/`, { table_code: tableCode });
      activateCustomerSession(response.data.access);
      navigate("/customer/home");
    } catch {
      setError("Could not authenticate table code.");
    }
  };

  return (
    <section className="panel">
      <h2>Customer Login</h2>
      <p className="muted">Use the table code provided at your seat.</p>
      {error ? <p className="error">{error}</p> : null}
      <form className="form-row" onSubmit={onSubmit}>
        <input
          value={tableCode}
          onChange={(e) => setTableCode(e.target.value)}
          placeholder="Enter table code"
          required
        />
        <button type="submit">Authenticate Table</button>
        <button className="button-secondary" type="button" onClick={() => navigate("/")}>
          Back
        </button>
      </form>
    </section>
  );
}

export default CustomerLoginPage;
